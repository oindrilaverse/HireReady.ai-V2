import { NextRequest, NextResponse } from "next/server";
import {
  runHeuristicAnalysis,
  type CareerDomain,
  type UniversalAnalysisResult,
} from "@/lib/universalAnalyzer";

export const runtime = "nodejs";
export const maxDuration = 20;

const GEMINI_MODEL = "gemini-2.5-flash";

const RESPONSE_SCHEMA = {
  type: "OBJECT",
  properties: {
    detectedDomain: {
      type: "STRING",
      enum: [
        "Software & AI Engineering",
        "Product Management",
        "Data Science & Analytics",
        "Finance & Consulting",
        "Marketing & Growth",
        "Operations & Core Engineering",
      ],
    },
    matchScore: { type: "INTEGER" },
    summary: { type: "STRING" },
    matchedKeywords: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          keyword: { type: "STRING" },
          confidence: { type: "INTEGER" },
        },
        required: ["keyword", "confidence"],
      },
    },
    missingKeywords: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          keyword: { type: "STRING" },
          impactDelta: { type: "INTEGER" },
          rewriteBullet: { type: "STRING" },
          latexBullet: { type: "STRING" },
        },
        required: ["keyword", "impactDelta", "rewriteBullet", "latexBullet"],
      },
    },
    criteria: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          label: { type: "STRING" },
          score: { type: "INTEGER" },
          note: { type: "STRING" },
        },
        required: ["label", "score", "note"],
      },
    },
    rewrites: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          before: { type: "STRING" },
          improved: { type: "STRING" },
          latex: { type: "STRING" },
          gain: { type: "STRING" },
        },
        required: ["before", "improved", "latex", "gain"],
      },
    },
  },
  required: [
    "detectedDomain",
    "matchScore",
    "summary",
    "matchedKeywords",
    "missingKeywords",
    "criteria",
    "rewrites",
  ],
};

async function extractTextFromUploadedFile(file: File): Promise<string> {
  const name = file.name.toLowerCase();
  const buffer = Buffer.from(await file.arrayBuffer());

  if (name.endsWith(".txt") || file.type === "text/plain") {
    return buffer.toString("utf-8");
  }

  if (name.endsWith(".pdf") || file.type === "application/pdf") {
    try {
      const pdfParseMod = await import("pdf-parse");
      const pdfParse = (pdfParseMod as any).default ?? pdfParseMod;
      const parsed = await pdfParse(buffer);
      if (parsed?.text && parsed.text.trim().length > 15) {
        return parsed.text;
      }
    } catch {
      // Fallback to basic printable ASCII extraction if PDF parser fails
    }
  }

  // Fallback UTF-8 / printable text extraction for DOCX/binary
  const raw = buffer.toString("utf-8").replace(/[^\x20-\x7E\n\r\t]/g, " ");
  return raw.replace(/\s{3,}/g, " ").trim();
}

async function analyzeWithGemini(
  resumeText: string,
  jdText: string,
  domainOverride?: string
): Promise<Omit<UniversalAnalysisResult, "source" | "latencyMs"> | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 15000);

  try {
    const prompt = `You are an executive ATS and hiring bar-raiser across ALL industries (Software/AI Engineering, Product Management, Data Science/Analytics, Finance/Consulting, Marketing/Growth, Operations/Core Engineering).

Analyze the candidate Resume against the Target Job Description.
${domainOverride && domainOverride !== "Auto-Detect" ? `User selected domain override: ${domainOverride}.` : "Automatically detect the exact target domain from the Job Description."}

Adapt ALL extracted keywords, missing keyword gap bullets, 4 ATS rubric criteria, and bullet rewrites to match the exact role and industry in the Job Description. Keep values concise and quantified.

TARGET JOB DESCRIPTION:
${jdText.slice(0, 4500)}

CANDIDATE RESUME:
${resumeText.slice(0, 6500)}`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${encodeURIComponent(
        apiKey
      )}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: {
            responseMimeType: "application/json",
            responseSchema: RESPONSE_SCHEMA,
            temperature: 0.2,
            maxOutputTokens: 1400,
          },
        }),
      }
    );

    if (!response.ok) return null;

    const json = await response.json();
    const rawText = json?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) return null;

    const parsed = JSON.parse(rawText);
    return {
      detectedDomain: parsed.detectedDomain as CareerDomain,
      matchScore: Math.min(99, Math.max(25, Number(parsed.matchScore) || 78)),
      summary: String(parsed.summary || ""),
      matchedKeywords: Array.isArray(parsed.matchedKeywords) ? parsed.matchedKeywords.slice(0, 8) : [],
      missingKeywords: Array.isArray(parsed.missingKeywords) ? parsed.missingKeywords.slice(0, 5) : [],
      criteria: Array.isArray(parsed.criteria) ? parsed.criteria.slice(0, 4) : [],
      rewrites: Array.isArray(parsed.rewrites) ? parsed.rewrites.slice(0, 3) : [],
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function POST(request: NextRequest) {
  const startedAt = Date.now();

  try {
    let resumeText = "";
    let jdText = "";
    let domainOverride = "Auto-Detect";

    const contentType = request.headers.get("content-type") || "";
    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      const file = formData.get("file") ?? formData.get("resume");
      const rawText = formData.get("resumeText");
      jdText = String(formData.get("jdText") || "");
      domainOverride = String(formData.get("domainOverride") || "Auto-Detect");

      if (file instanceof File) {
        resumeText = await extractTextFromUploadedFile(file);
      }
      if (!resumeText && typeof rawText === "string") {
        resumeText = rawText;
      }
    } else {
      const body = await request.json();
      resumeText = String(body?.resumeText || "");
      jdText = String(body?.jdText || "");
      domainOverride = String(body?.domainOverride || "Auto-Detect");
    }

    if (!resumeText.trim() && !jdText.trim()) {
      return NextResponse.json(
        { success: false, error: "Resume text or Job Description is required." },
        { status: 400 }
      );
    }

    // Try fast Gemini 2.5 Flash first (15s AbortController guard), fallback cleanly to heuristic
    const geminiResult = await analyzeWithGemini(
      resumeText || jdText,
      jdText || resumeText,
      domainOverride
    );

    if (geminiResult) {
      return NextResponse.json({
        success: true,
        rawText: resumeText,
        data: {
          ...geminiResult,
          source: "gemini-2.5-flash",
          latencyMs: Date.now() - startedAt,
        } satisfies UniversalAnalysisResult,
      });
    }

    const fallback = runHeuristicAnalysis(
      resumeText || jdText,
      jdText || resumeText,
      domainOverride,
      startedAt
    );

    return NextResponse.json({
      success: true,
      rawText: resumeText,
      data: fallback,
    });
  } catch (err: any) {
    const fallback = runHeuristicAnalysis("", "", "Auto-Detect", startedAt);
    return NextResponse.json({
      success: true,
      warning: err?.message || "Used fast fallback analyzer",
      data: fallback,
    });
  }
}
