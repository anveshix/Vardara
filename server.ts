import crypto from "crypto";
import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, GenerateVideosOperation } from "@google/genai";
import {
  extractDataUriBase64,
  fetchSafeUrlMarkdown,
  generalApiLimiter,
  handleApiError,
  heavyMediaLimiter,
  HttpError,
  parseAndValidateModelJson,
  uploadMiddleware,
} from "./server/security.ts";
import {
  chatRequestSchema,
  extractRequestSchema,
  generateImageRequestSchema,
  generateLessonPlanRequestSchema,
  generateMaterialsRequestSchema,
  generateVideoRequestSchema,
  generateWorksheetRequestSchema,
  lessonPlanGeminiResponseSchema,
  lessonPlanOutputZodSchema,
  materialsGeminiResponseSchema,
  materialsOutputZodSchema,
  transcribeAudioRequestSchema,
  videoStatusRequestSchema,
  worksheetGeminiResponseSchema,
  worksheetOutputZodSchema,
} from "./server/schemas.ts";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Bounded server-side token map for proxying authenticated video downloads safely
const MAX_VIDEO_TOKENS = 100;
const VIDEO_TOKEN_TTL_MS = 60 * 60 * 1000;
const videoProxyTokens = new Map<string, { uri: string; expiresAt: number }>();

function registerVideoProxyToken(uri: string): string {
  const now = Date.now();
  for (const [key, entry] of videoProxyTokens.entries()) {
    if (entry.expiresAt <= now) {
      videoProxyTokens.delete(key);
    }
  }
  if (videoProxyTokens.size >= MAX_VIDEO_TOKENS) {
    const oldestKey = videoProxyTokens.keys().next().value;
    if (oldestKey) videoProxyTokens.delete(oldestKey);
  }
  const token = crypto.randomBytes(16).toString("hex");
  videoProxyTokens.set(token, { uri, expiresAt: now + VIDEO_TOKEN_TTL_MS });
  return token;
}

function normalizeLevelLabel(level: string | number | undefined): string {
  if (level === 1 || level === "1") return "Seed (Beginner)";
  if (level === 2 || level === "2") return "Sprout (Intermediate)";
  if (level === 3 || level === "3") return "Bloom (Advanced)";
  if (typeof level === "string" && level.trim()) return level.trim();
  return "Sprout (Intermediate / Executive)";
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.set("trust proxy", 1);

  // CORS for the static GitHub Pages client and local development. This is a
  // browser boundary only; API abuse protection remains in the rate limiters.
  const allowedOrigins = new Set(
    (process.env.ALLOWED_ORIGINS || "https://anveshix.github.io,http://localhost:3000,http://localhost:5173")
      .split(",")
      .map((origin) => origin.trim())
      .filter(Boolean)
  );
  app.use((req, res, next) => {
    const origin = req.headers.origin;
    if (origin && !allowedOrigins.has(origin)) {
      res.status(403).json({ error: "This site is not allowed to use the Verdara API." });
      return;
    }
    if (origin) {
      res.setHeader("Access-Control-Allow-Origin", origin);
      res.setHeader("Vary", "Origin");
      res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
      res.setHeader("Access-Control-Allow-Headers", "Content-Type,Authorization");
    }
    if (req.method === "OPTIONS") {
      res.sendStatus(204);
      return;
    }
    next();
  });

  // Baseline security headers (preserve iframe embedding for preview environments)
  app.use((_req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    next();
  });

  // Strict JSON payload cap; binary file uploads stream through multipart/form-data
  app.use(express.json({ limit: "5mb" }));

  // Operational health endpoint
  app.get("/api/health", (_req, res) => {
    res.json({
      status: "ok",
      uptimeSeconds: Math.round(process.uptime()),
      timestamp: new Date().toISOString(),
    });
  });

  // Apply tiered rate limiting on AI endpoints
  app.use("/api/extract", generalApiLimiter);
  app.use("/api/generate-materials", generalApiLimiter);
  app.use("/api/chat", generalApiLimiter);
  app.use("/api/generate-worksheet", generalApiLimiter);
  app.use("/api/generate-lesson-plan", generalApiLimiter);
  app.use("/api/transcribe-audio", generalApiLimiter);
  app.use("/api/generate-image", heavyMediaLimiter);
  app.use("/api/generate-video", heavyMediaLimiter);

  // Extract structured learning summary from uploaded files, pasted text, or validated public URLs
  app.post("/api/extract", uploadMiddleware.single("file"), async (req, res) => {
    try {
      const uploadedFile = req.file;
      const body = extractRequestSchema.parse(req.body || {});

      const prompt = `You are a high-fidelity educational document parser for Verdara Academy.
Extract the core concepts from this content, preserving complex structures like tables, formulas, code blocks, and terminology in clean Markdown.
Output a comprehensive plain-text learning summary containing key terms, mental models, analogies, and core principles.`;

      const parts: Array<{ text: string } | { inlineData: { mimeType: string; data: string } }> = [];

      if (uploadedFile) {
        const mimeType = uploadedFile.mimetype || "application/octet-stream";
        if (mimeType.startsWith("text/") || mimeType === "application/json") {
          const decodedText = uploadedFile.buffer.toString("utf-8").slice(0, 120_000);
          parts.push({ text: `${prompt}\n\nFilename: ${uploadedFile.originalname}\n\n${decodedText}` });
        } else {
          parts.push({ text: `${prompt}\n\nFilename: ${uploadedFile.originalname}` });
          parts.push({
            inlineData: {
              mimeType,
              data: uploadedFile.buffer.toString("base64"),
            },
          });
        }
      } else if (body.url) {
        const safeMarkdown = await fetchSafeUrlMarkdown(body.url);
        parts.push({ text: `${prompt}\n\nSource URL: ${body.url}\n\n${safeMarkdown}` });
      } else if (body.text && body.text.trim()) {
        parts.push({ text: `${prompt}\n\n${body.text.trim()}` });
      } else if (body.data && body.mimeType) {
        const base64Data = extractDataUriBase64(body.data);
        parts.push({ text: prompt });
        parts.push({ inlineData: { mimeType: body.mimeType, data: base64Data } });
      } else {
        throw new HttpError(400, "No file, text, or URL was provided.");
      }

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: { parts },
      });

      const extractedText = (response.text || "").trim();
      if (!extractedText) {
        throw new HttpError(502, "Could not extract meaningful content from the source.");
      }

      res.json({ text: extractedText });
    } catch (error) {
      handleApiError(req, res, error, "extract");
    }
  });

  // Generate 100X Deep Learning Materials with strict responseSchema & Zod validation
  app.post("/api/generate-materials", async (req, res) => {
    try {
      const { summary, level } = generateMaterialsRequestSchema.parse(req.body);
      const depthLabel = normalizeLevelLabel(level);

      const prompt = `You are the Verdara 100X Deep Course Content Factory Machine.
Transform the provided source summary into an exhaustive, publication-grade interactive curriculum.
Target Difficulty Level: ${depthLabel}
Brand Integrity Rule: Keep all frameworks, case studies, and academy references strictly proprietary to Verdara Research Academies without third-party institutional trademarks.

Requirements:
1. Notes: Generate 4-6 deep chapters with multi-paragraph theory, proprietary 4-step Verdara frameworks, real-world-style case studies with quantifiable outcomes, quantitative formulas/metrics, key terms, analogies, executive takeaways, and self-audit diagnostic checklists.
2. Flashcards: 6-10 spaced repetition cards with term, definition, analogy, and application hints.
3. Quiz: 6-8 scenario-based multiple-choice questions with 4 distinct options, zero-indexed integer correctAnswer (0-3), and thorough explanations.
4. Slides: 6-8 structured presentation slides with bullets and presenter notes.
5. MindMap: Hierarchical conceptual tree with branches and leaf concepts.

Content Source:
${summary}`;

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: materialsGeminiResponseSchema,
        },
      });

      const validated = parseAndValidateModelJson(response.text, materialsOutputZodSchema);
      res.json({ data: validated });
    } catch (error) {
      handleApiError(req, res, error, "generate-materials");
    }
  });

  // Stateful, context-aware AI Tutor Chat
  app.post("/api/chat", async (req, res) => {
    try {
      const { history, message, context } = chatRequestSchema.parse(req.body);

      const contextLines: string[] = [
        "You are Verdara AI Tutor, a warm, rigorous educational coach.",
        "Keep responses clear, well-structured, concise, and grounded in the learner's current study material when provided.",
        "Encourage active recall by asking brief follow-up check questions when helpful.",
      ];

      if (context?.courseTitle) {
        contextLines.push(`Active Course: ${context.courseTitle}`);
      }
      if (context?.lessonTitle) {
        contextLines.push(`Active Lesson: ${context.lessonTitle}`);
      }
      if (context?.summary) {
        contextLines.push(`Reference Study Notes:\n${context.summary}`);
      }

      // Replay conversation history (skip leading welcome bot message if history begins with 'model')
      const trimmedHistory = history.slice(-20);
      const firstUserIdx = trimmedHistory.findIndex((turn) => turn.role === "user");
      const sdkHistory =
        firstUserIdx >= 0
          ? trimmedHistory.slice(firstUserIdx).map((turn) => ({
              role: turn.role,
              parts: [{ text: turn.text }],
            }))
          : [];

      const chat = ai.chats.create({
        model: "gemini-3.5-flash-lite",
        history: sdkHistory,
        config: {
          systemInstruction: contextLines.join("\n"),
        },
      });

      const response = await chat.sendMessage({ message });
      const replyText = (response.text || "").trim();
      if (!replyText) {
        throw new HttpError(502, "Tutor returned an empty response. Please try again.");
      }

      res.json({ text: replyText });
    } catch (error) {
      handleApiError(req, res, error, "chat");
    }
  });

  // Image Generation for study notes & flashcards
  app.post("/api/generate-image", async (req, res) => {
    try {
      const { prompt, aspectRatio } = generateImageRequestSchema.parse(req.body);
      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite-image",
        contents: { parts: [{ text: prompt }] },
        config: { imageConfig: { aspectRatio, imageSize: "1K" } },
      });

      let imageUrl: string | null = null;
      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData?.data) {
          const mime = part.inlineData.mimeType || "image/png";
          imageUrl = `data:${mime};base64,${part.inlineData.data}`;
          break;
        }
      }

      if (!imageUrl) {
        throw new HttpError(502, "Image generation did not return an image.");
      }

      res.json({ imageUrl });
    } catch (error) {
      handleApiError(req, res, error, "generate-image");
    }
  });

  // AI Mastery Worksheet Generator API (enforces exerciseCount + strict responseSchema)
  app.post("/api/generate-worksheet", async (req, res) => {
    try {
      const { topic, gradeLevel, exerciseCount, notesSummary } = generateWorksheetRequestSchema.parse(req.body);

      const prompt = `You are the Verdara Educational Content Engine.
Generate an exhaustive, publication-grade student and executive worksheet for the topic: "${topic}".
Target Level: ${gradeLevel}
Required Exercise Count: Generate EXACTLY ${exerciseCount} progressive exercises (numbered id 1 through ${exerciseCount}), covering a balanced mix of fill-blank, matching, scenario-analysis, short-answer, and reflection tasks.
Context Details: ${notesSummary || "Core principles of organizational excellence and strategic decision-making."}
Brand Integrity Rule: Keep all scenarios, frameworks, and institution names strictly proprietary to Verdara Academy (no third-party trademarks).`;

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: worksheetGeminiResponseSchema,
        },
      });

      const validated = parseAndValidateModelJson(response.text, worksheetOutputZodSchema);
      res.json({ data: validated });
    } catch (error) {
      handleApiError(req, res, error, "generate-worksheet");
    }
  });

  // AI Masterclass Lesson Planner API (strict responseSchema + copyright neutralization)
  app.post("/api/generate-lesson-plan", async (req, res) => {
    try {
      const { topic, duration, pedagogicalModel, notesSummary } = generateLessonPlanRequestSchema.parse(req.body);

      const prompt = `You are a Verdara curriculum architect and pedagogical designer.
Generate an exhaustive, university/masterclass-grade instructional lesson plan for the topic: "${topic}".
Target Duration: ${duration} (ensure the sum of phase durationMinutes matches this target duration accurately)
Pedagogical Model: ${pedagogicalModel}
Context: ${notesSummary || "Core soft skills, applied logic, and leadership systems"}
Brand Integrity Rule: Use strictly Verdara Academy competency standards and proprietary pedagogical references (never third-party institutional trademarks).`;

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: lessonPlanGeminiResponseSchema,
        },
      });

      const validated = parseAndValidateModelJson(response.text, lessonPlanOutputZodSchema);
      res.json({ data: validated });
    } catch (error) {
      handleApiError(req, res, error, "generate-lesson-plan");
    }
  });

  // Video Generation (Veo) + Secure Authenticated Download Proxy
  app.post("/api/generate-video", async (req, res) => {
    try {
      const { prompt } = generateVideoRequestSchema.parse(req.body);
      const operation = await ai.models.generateVideos({
        model: "veo-3.1-lite-generate-preview",
        prompt,
        config: { numberOfVideos: 1, resolution: "1080p", aspectRatio: "16:9" },
      });
      res.json({ operationName: operation.name });
    } catch (error) {
      handleApiError(req, res, error, "generate-video");
    }
  });

  app.post("/api/video-status", async (req, res) => {
    try {
      const { operationName } = videoStatusRequestSchema.parse(req.body);
      const op = new GenerateVideosOperation();
      op.name = operationName;
      const updated = await ai.operations.getVideosOperation({ operation: op });
      const rawUri = updated.response?.generatedVideos?.[0]?.video?.uri;

      if (updated.done && rawUri) {
        const token = registerVideoProxyToken(rawUri);
        res.json({ done: true, uri: `/api/video-proxy/${token}` });
        return;
      }

      res.json({ done: Boolean(updated.done), uri: null });
    } catch (error) {
      handleApiError(req, res, error, "video-status");
    }
  });

  app.get("/api/video-proxy/:token", async (req, res) => {
    try {
      const token = req.params.token;
      const record = videoProxyTokens.get(token);
      if (!record || record.expiresAt <= Date.now()) {
        videoProxyTokens.delete(token);
        throw new HttpError(404, "Video stream link has expired or does not exist.");
      }

      const upstream = await fetch(record.uri, {
        headers: process.env.GEMINI_API_KEY
          ? { "x-goog-api-key": process.env.GEMINI_API_KEY }
          : {},
        signal: AbortSignal.timeout(30_000),
      });

      if (!upstream.ok) {
        throw new HttpError(502, "Unable to retrieve generated video stream.");
      }

      const contentType = upstream.headers.get("content-type") || "video/mp4";
      res.setHeader("Content-Type", contentType);
      res.setHeader("Cache-Control", "private, max-age=300");

      const buffer = Buffer.from(await upstream.arrayBuffer());
      res.send(buffer);
    } catch (error) {
      handleApiError(req, res, error, "video-proxy");
    }
  });

  // Audio Transcription using dedicated gemini-3.5-transcribe model
  app.post("/api/transcribe-audio", uploadMiddleware.single("file"), async (req, res) => {
    try {
      let mimeType: string;
      let base64Audio: string;

      if (req.file) {
        mimeType = req.file.mimetype || "audio/mpeg";
        if (!mimeType.toLowerCase().startsWith("audio/")) {
          throw new HttpError(400, "Uploaded file must be an audio format.");
        }
        base64Audio = req.file.buffer.toString("base64");
      } else {
        const body = transcribeAudioRequestSchema.parse(req.body);
        mimeType = body.mimeType;
        base64Audio = extractDataUriBase64(body.data);
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.5-transcribe",
        contents: {
          parts: [
            { text: "Transcribe the following audio accurately with clean punctuation:" },
            { inlineData: { mimeType, data: base64Audio } },
          ],
        },
      });

      res.json({ text: (response.text || "").trim() });
    } catch (error) {
      handleApiError(req, res, error, "transcribe-audio");
    }
  });

  // Multer & Express JSON error fallback for /api/*
  app.use("/api", (err: unknown, req: express.Request, res: express.Response, _next: express.NextFunction) => {
    handleApiError(req, res, err, "api-middleware");
  });

  // Vite middleware for development; static SPA serving for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
