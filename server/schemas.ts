import { Type } from "@google/genai";
import { z } from "zod";

// ---- Request Validation Schemas ----

export const extractRequestSchema = z.object({
  fileName: z.string().max(260).optional(),
  mimeType: z.string().max(120).optional(),
  data: z.string().max(15_000_000).optional(),
  text: z.string().max(120_000).optional(),
  url: z.string().max(2048).optional(),
});

export const generateMaterialsRequestSchema = z.object({
  summary: z.string().trim().min(10, "Please provide at least 10 characters of source content.").max(120_000),
  level: z.union([z.number().int().min(1).max(3), z.string().trim().min(1).max(80)]).optional(),
});

export const chatRequestSchema = z.object({
  message: z.string().trim().min(1, "Message cannot be empty.").max(4000),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "model"]),
        text: z.string().max(4000),
      })
    )
    .max(40)
    .optional()
    .default([]),
  context: z
    .object({
      courseTitle: z.string().max(200).optional(),
      lessonTitle: z.string().max(200).optional(),
      summary: z.string().max(8000).optional(),
    })
    .optional(),
});

export const generateWorksheetRequestSchema = z.object({
  topic: z.string().trim().min(2, "Topic is required.").max(200),
  gradeLevel: z.string().trim().min(2).max(100).optional().default("Executive / University"),
  exerciseCount: z.coerce.number().int().min(1).max(10).optional().default(5),
  notesSummary: z.string().max(10_000).optional(),
});

export const generateLessonPlanRequestSchema = z.object({
  topic: z.string().trim().min(2, "Topic is required.").max(200),
  duration: z.string().trim().min(2).max(80).optional().default("60 Minutes"),
  pedagogicalModel: z.string().trim().min(2).max(120).optional().default("5E Instructional Model"),
  notesSummary: z.string().max(10_000).optional(),
});

export const generateImageRequestSchema = z.object({
  prompt: z.string().trim().min(3).max(1000),
  aspectRatio: z.enum(["1:1", "3:4", "4:3", "9:16", "16:9"]).optional().default("1:1"),
});

export const generateVideoRequestSchema = z.object({
  prompt: z.string().trim().min(3).max(1000),
});

export const videoStatusRequestSchema = z.object({
  operationName: z.string().trim().min(5).max(400),
});

export const transcribeAudioRequestSchema = z.object({
  mimeType: z
    .string()
    .trim()
    .refine((m) => m.toLowerCase().startsWith("audio/"), "Only audio MIME types are supported."),
  data: z.string().min(10).max(20_000_000),
});

// ---- Output Validation Schemas ----

export const worksheetOutputZodSchema = z.object({
  title: z.string().min(1),
  targetAudience: z.string().min(1),
  estimatedDuration: z.string().min(1),
  learningObjectives: z.array(z.string()).min(1),
  exercises: z
    .array(
      z.object({
        id: z.number(),
        type: z.enum(["fill-blank", "matching", "scenario-analysis", "short-answer", "reflection"]),
        title: z.string(),
        instruction: z.string(),
        promptText: z.string(),
        optionsOrTerms: z.array(z.string()).optional(),
        sampleSolution: z.string(),
        rubricHint: z.string(),
      })
    )
    .min(1),
  bonusChallenge: z.object({
    title: z.string(),
    scenario: z.string(),
    deliverable: z.string(),
  }),
});

export const lessonPlanOutputZodSchema = z.object({
  unitTitle: z.string().min(1),
  lessonNumber: z.string().min(1),
  topic: z.string().min(1),
  targetAudience: z.string().min(1),
  totalDuration: z.string().min(1),
  standardsAlignment: z.array(z.string()).min(1),
  essentialQuestions: z.array(z.string()).min(1),
  bloomTaxonomyLevel: z.string().min(1),
  materialsNeeded: z.array(z.string()).min(1),
  vocabularyTerms: z.array(z.string()).min(1),
  phases: z
    .array(
      z.object({
        phaseName: z.string(),
        durationMinutes: z.number(),
        instructorActivity: z.string(),
        learnerActivity: z.string(),
        pedagogicalPurpose: z.string(),
        formativeCheck: z.string(),
      })
    )
    .min(1),
  differentiation: z.object({
    scaffoldingSupport: z.string(),
    advancedExtension: z.string(),
    ellSupport: z.string(),
  }),
  assessmentStrategy: z.object({
    formative: z.string(),
    summative: z.string(),
    homeworkOrExtension: z.string(),
  }),
});

export const materialsOutputZodSchema = z.object({
  notes: z.array(z.record(z.string(), z.any())).min(1),
  mindMap: z.record(z.string(), z.any()),
  flashcards: z.array(z.record(z.string(), z.any())).min(1),
  quiz: z.array(z.record(z.string(), z.any())).min(1),
  slides: z.array(z.record(z.string(), z.any())).min(1),
});

// ---- Gemini Structured Output Schemas (Type) ----

export const materialsGeminiResponseSchema = {
  type: Type.OBJECT,
  properties: {
    notes: {
      type: Type.ARRAY,
      description: "Deep chapter notes with theory, frameworks, case studies, formulas, and self-audit.",
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          definition: { type: Type.STRING },
          deepTheory: { type: Type.ARRAY, items: { type: Type.STRING } },
          framework: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              steps: { type: Type.ARRAY, items: { type: Type.STRING } },
              matrix: { type: Type.STRING },
            },
            required: ["name", "steps"],
          },
          caseStudy: {
            type: Type.OBJECT,
            properties: {
              company: { type: Type.STRING },
              challenge: { type: Type.STRING },
              intervention: { type: Type.STRING },
              outcome: { type: Type.STRING },
              lesson: { type: Type.STRING },
            },
            required: ["company", "challenge", "intervention", "outcome", "lesson"],
          },
          terms: { type: Type.ARRAY, items: { type: Type.STRING } },
          analogy: { type: Type.STRING },
          takeaway: { type: Type.STRING },
          formulaOrMetric: { type: Type.STRING },
          selfAudit: {
            type: Type.OBJECT,
            properties: {
              prompt: { type: Type.STRING },
              checklist: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: ["prompt", "checklist"],
          },
        },
        required: ["title", "definition", "terms", "analogy", "takeaway"],
      },
    },
    mindMap: {
      type: Type.OBJECT,
      description: "Nodes and branches for an interactive mind map.",
      properties: {
        name: { type: Type.STRING },
        children: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              children: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: { name: { type: Type.STRING } },
                  required: ["name"],
                },
              },
            },
            required: ["name"],
          },
        },
      },
      required: ["name", "children"],
    },
    flashcards: {
      type: Type.ARRAY,
      description: "Flash cards for spaced repetition.",
      items: {
        type: Type.OBJECT,
        properties: {
          term: { type: Type.STRING },
          definition: { type: Type.STRING },
          analogy: { type: Type.STRING },
          applicationHint: { type: Type.STRING },
        },
        required: ["term", "definition", "analogy"],
      },
    },
    quiz: {
      type: Type.ARRAY,
      description: "Multiple choice questions with traps and distractor options.",
      items: {
        type: Type.OBJECT,
        properties: {
          question: { type: Type.STRING },
          options: { type: Type.ARRAY, items: { type: Type.STRING } },
          correctAnswer: { type: Type.INTEGER },
          explanation: { type: Type.STRING },
          difficulty: { type: Type.STRING },
        },
        required: ["question", "options", "correctAnswer", "explanation"],
      },
    },
    slides: {
      type: Type.ARRAY,
      description: "Masterclass slide deck contents.",
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          subtitle: { type: Type.STRING },
          content: { type: Type.ARRAY, items: { type: Type.STRING } },
          frameworkVisual: { type: Type.STRING },
          speakerNotes: { type: Type.STRING },
        },
        required: ["title", "content"],
      },
    },
  },
  required: ["notes", "mindMap", "flashcards", "quiz", "slides"],
};

export const worksheetGeminiResponseSchema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING },
    targetAudience: { type: Type.STRING },
    estimatedDuration: { type: Type.STRING },
    learningObjectives: { type: Type.ARRAY, items: { type: Type.STRING } },
    exercises: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.INTEGER },
          type: {
            type: Type.STRING,
            enum: ["fill-blank", "matching", "scenario-analysis", "short-answer", "reflection"],
          },
          title: { type: Type.STRING },
          instruction: { type: Type.STRING },
          promptText: { type: Type.STRING },
          optionsOrTerms: { type: Type.ARRAY, items: { type: Type.STRING } },
          sampleSolution: { type: Type.STRING },
          rubricHint: { type: Type.STRING },
        },
        required: ["id", "type", "title", "instruction", "promptText", "sampleSolution", "rubricHint"],
      },
    },
    bonusChallenge: {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        scenario: { type: Type.STRING },
        deliverable: { type: Type.STRING },
      },
      required: ["title", "scenario", "deliverable"],
    },
  },
  required: ["title", "targetAudience", "estimatedDuration", "learningObjectives", "exercises", "bonusChallenge"],
};

export const lessonPlanGeminiResponseSchema = {
  type: Type.OBJECT,
  properties: {
    unitTitle: { type: Type.STRING },
    lessonNumber: { type: Type.STRING },
    topic: { type: Type.STRING },
    targetAudience: { type: Type.STRING },
    totalDuration: { type: Type.STRING },
    standardsAlignment: { type: Type.ARRAY, items: { type: Type.STRING } },
    essentialQuestions: { type: Type.ARRAY, items: { type: Type.STRING } },
    bloomTaxonomyLevel: { type: Type.STRING },
    materialsNeeded: { type: Type.ARRAY, items: { type: Type.STRING } },
    vocabularyTerms: { type: Type.ARRAY, items: { type: Type.STRING } },
    phases: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          phaseName: { type: Type.STRING },
          durationMinutes: { type: Type.INTEGER },
          instructorActivity: { type: Type.STRING },
          learnerActivity: { type: Type.STRING },
          pedagogicalPurpose: { type: Type.STRING },
          formativeCheck: { type: Type.STRING },
        },
        required: [
          "phaseName",
          "durationMinutes",
          "instructorActivity",
          "learnerActivity",
          "pedagogicalPurpose",
          "formativeCheck",
        ],
      },
    },
    differentiation: {
      type: Type.OBJECT,
      properties: {
        scaffoldingSupport: { type: Type.STRING },
        advancedExtension: { type: Type.STRING },
        ellSupport: { type: Type.STRING },
      },
      required: ["scaffoldingSupport", "advancedExtension", "ellSupport"],
    },
    assessmentStrategy: {
      type: Type.OBJECT,
      properties: {
        formative: { type: Type.STRING },
        summative: { type: Type.STRING },
        homeworkOrExtension: { type: Type.STRING },
      },
      required: ["formative", "summative", "homeworkOrExtension"],
    },
  },
  required: [
    "unitTitle",
    "lessonNumber",
    "topic",
    "targetAudience",
    "totalDuration",
    "standardsAlignment",
    "essentialQuestions",
    "bloomTaxonomyLevel",
    "materialsNeeded",
    "vocabularyTerms",
    "phases",
    "differentiation",
    "assessmentStrategy",
  ],
};
