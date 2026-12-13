import crypto from "crypto";
import dns from "dns/promises";
import net from "net";
import type { Request, Response } from "express";
import rateLimit from "express-rate-limit";
import multer from "multer";
import { ZodError, type ZodType } from "zod";

const ALLOWED_UPLOAD_MIME_PREFIXES = ["image/", "audio/", "video/"];
const ALLOWED_UPLOAD_EXACT_MIMES = new Set([
  "application/pdf",
  "text/plain",
  "text/markdown",
  "text/csv",
  "application/json",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

export const MAX_UPLOAD_BYTES = 25 * 1024 * 1024; // 25 MB
const MAX_REMOTE_TEXT_CHARS = 120_000;
const REMOTE_FETCH_TIMEOUT_MS = 15_000;

export const uploadMiddleware = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_UPLOAD_BYTES,
    files: 1,
  },
  fileFilter: (_req, file, cb) => {
    const mime = (file.mimetype || "").toLowerCase();
    const isAllowed =
      ALLOWED_UPLOAD_EXACT_MIMES.has(mime) ||
      ALLOWED_UPLOAD_MIME_PREFIXES.some((prefix) => mime.startsWith(prefix));
    if (!isAllowed) {
      cb(new Error(`Unsupported file type: ${mime || "unknown"}`));
      return;
    }
    cb(null, true);
  },
});

export const generalApiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many requests. Please wait a few minutes and try again." },
});

export const heavyMediaLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 12,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Media generation rate limit reached. Please try again shortly." },
});

function isPrivateOrReservedIpv4(ip: string): boolean {
  const parts = ip.split(".").map(Number);
  if (parts.length !== 4 || parts.some((n) => Number.isNaN(n) || n < 0 || n > 255)) {
    return true;
  }
  const [a, b] = parts;
  if (a === 0 || a === 10 || a === 127) return true;
  if (a === 169 && b === 254) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 168) return true;
  if (a === 100 && b >= 64 && b <= 127) return true;
  if (a >= 224) return true;
  return false;
}

function isPrivateOrReservedIpv6(ip: string): boolean {
  const normalized = ip.toLowerCase();
  if (normalized === "::1" || normalized === "::") return true;
  if (normalized.startsWith("fc") || normalized.startsWith("fd")) return true;
  if (normalized.startsWith("fe8") || normalized.startsWith("fe9") || normalized.startsWith("fea") || normalized.startsWith("feb")) {
    return true;
  }
  if (normalized.startsWith("::ffff:")) {
    return isPrivateOrReservedIpv4(normalized.slice(7));
  }
  return false;
}

function isRestrictedIp(address: string): boolean {
  const version = net.isIP(address);
  if (version === 4) return isPrivateOrReservedIpv4(address);
  if (version === 6) return isPrivateOrReservedIpv6(address);
  return true;
}

export async function validatePublicUrl(rawUrl: string): Promise<URL> {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    throw new HttpError(400, "Invalid URL format. Provide a valid http:// or https:// web address.");
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new HttpError(400, "Only http:// and https:// URLs are supported.");
  }

  if (parsed.username || parsed.password) {
    throw new HttpError(400, "URLs with embedded credentials are not allowed.");
  }

  const hostname = parsed.hostname.toLowerCase();
  if (
    hostname === "localhost" ||
    hostname.endsWith(".localhost") ||
    hostname.endsWith(".local") ||
    hostname.endsWith(".internal") ||
    hostname === "metadata.google.internal"
  ) {
    throw new HttpError(400, "Local or internal network addresses cannot be fetched.");
  }

  if (net.isIP(hostname) !== 0) {
    if (isRestrictedIp(hostname)) {
      throw new HttpError(400, "Private or reserved IP addresses cannot be fetched.");
    }
    return parsed;
  }

  try {
    const records = await dns.lookup(hostname, { all: true });
    if (!records.length || records.some((rec) => isRestrictedIp(rec.address))) {
      throw new HttpError(400, "Target host resolves to a restricted network address.");
    }
  } catch (err) {
    if (err instanceof HttpError) throw err;
    throw new HttpError(400, "Could not resolve the provided URL hostname.");
  }

  return parsed;
}

export async function fetchSafeUrlMarkdown(rawUrl: string): Promise<string> {
  const validUrl = await validatePublicUrl(rawUrl);
  const jinaEndpoint = `https://r.jina.ai/${validUrl.toString()}`;

  const fetchRes = await fetch(jinaEndpoint, {
    method: "GET",
    headers: {
      Accept: "text/plain, text/markdown;q=0.9",
      "User-Agent": "Verdara-Extractor/1.0",
    },
    signal: AbortSignal.timeout(REMOTE_FETCH_TIMEOUT_MS),
  });

  if (!fetchRes.ok) {
    throw new HttpError(502, `Unable to fetch content from that URL (upstream status ${fetchRes.status}).`);
  }

  const reader = fetchRes.body?.getReader();
  if (!reader) {
    const fallbackText = await fetchRes.text();
    return fallbackText.slice(0, MAX_REMOTE_TEXT_CHARS);
  }

  const decoder = new TextDecoder("utf-8");
  let collected = "";
  while (collected.length < MAX_REMOTE_TEXT_CHARS) {
    const { done, value } = await reader.read();
    if (done) break;
    collected += decoder.decode(value, { stream: true });
  }
  await reader.cancel().catch(() => {});

  const trimmed = collected.slice(0, MAX_REMOTE_TEXT_CHARS).trim();
  if (!trimmed) {
    throw new HttpError(422, "The provided URL did not return readable text content.");
  }
  return trimmed;
}

export class HttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export function stripJsonCodeFences(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.startsWith("```json")) {
    return trimmed.replace(/^```json\s*/i, "").replace(/\s*```$/, "").trim();
  }
  if (trimmed.startsWith("```")) {
    return trimmed.replace(/^```\s*/, "").replace(/\s*```$/, "").trim();
  }
  return trimmed;
}

export function parseAndValidateModelJson<T>(rawText: string | undefined, schema: ZodType<T>): T {
  const cleaned = stripJsonCodeFences(rawText || "");
  if (!cleaned) {
    throw new HttpError(502, "AI service returned an empty response. Please try again.");
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    throw new HttpError(502, "AI service returned malformed JSON. Please retry.");
  }

  const result = schema.safeParse(parsed);
  if (!result.success) {
    throw new HttpError(502, "AI response did not match the expected structure. Please retry.");
  }

  return result.data;
}

export function extractDataUriBase64(dataUri: string): string {
  const commaIdx = dataUri.indexOf(",");
  const payload = commaIdx >= 0 ? dataUri.slice(commaIdx + 1).trim() : dataUri.trim();
  if (!payload || payload.length < 4) {
    throw new HttpError(400, "Uploaded file data is empty or invalid.");
  }
  return payload;
}

export function handleApiError(req: Request, res: Response, error: unknown, context: string): void {
  const requestId = crypto.randomUUID().slice(0, 8);

  if (error instanceof ZodError) {
    const details = error.issues.map((issue) => `${issue.path.join(".") || "body"}: ${issue.message}`);
    res.status(400).json({
      error: "Invalid request parameters.",
      details,
      requestId,
    });
    return;
  }

  if (error instanceof HttpError) {
    res.status(error.status).json({
      error: error.message,
      requestId,
    });
    return;
  }

  if (error instanceof multer.MulterError) {
    const message =
      error.code === "LIMIT_FILE_SIZE"
        ? `File exceeds the maximum allowed size of ${Math.round(MAX_UPLOAD_BYTES / (1024 * 1024))} MB.`
        : `File upload error: ${error.message}`;
    res.status(400).json({ error: message, requestId });
    return;
  }

  const errObj = error as { status?: number; code?: string | number; message?: string };
  const rawMessage = String(errObj?.message || "");
  console.error(`[API Error][${context}][${requestId}]`, error);

  if (
    errObj?.status === 403 ||
    rawMessage.includes("PERMISSION_DENIED") ||
    rawMessage.includes("API_KEY_INVALID") ||
    rawMessage.includes("API key not valid")
  ) {
    res.status(403).json({
      error: "AI service authentication failed. Please verify your API key in Settings > Secrets.",
      requestId,
    });
    return;
  }

  if (errObj?.status === 429 || rawMessage.includes("RESOURCE_EXHAUSTED")) {
    res.status(429).json({
      error: "AI quota or rate limit reached. Please wait a moment or check your billing tier in Settings > Secrets.",
      requestId,
    });
    return;
  }

  if (errObj?.status === 404 || rawMessage.includes("NOT_FOUND")) {
    res.status(502).json({
      error: "Requested AI model is currently unavailable.",
      requestId,
    });
    return;
  }

  res.status(500).json({
    error: "An unexpected server error occurred. Please try again.",
    requestId,
  });
}
