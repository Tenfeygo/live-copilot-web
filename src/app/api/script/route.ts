import OpenAI from "openai";
import { z } from "zod";
import { buildSystemPrompt, buildUserPrompt } from "@/lib/prompts/live-copilot";
import { Vibe } from "@/lib/types";

export const runtime = "nodejs";

const requestSchema = z.object({
  materialName: z.string().min(1),
  vibe: z.enum(["professional", "emotional"]),
  regenerateNonce: z.string().optional(),
});

const responseSchema = z.object({
  history: z.string().min(1),
  humanity: z.string().min(1),
  styling: z.string().min(1),
  gifting: z.string().min(1),
});

function createMiniMaxClient(apiKey: string) {
  return new OpenAI({
    apiKey,
    baseURL: process.env.MINIMAX_BASE_URL || "https://api.minimax.io/v1",
  });
}

function normalizeModelJsonText(raw: string) {
  const withoutFence = raw
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "");

  // Remove control chars that often break JSON parsing from model output.
  return withoutFence.replace(/[\u0000-\u001f]/g, " ");
}

function extractJsonPayload(raw: string) {
  const normalized = normalizeModelJsonText(raw);

  try {
    return JSON.parse(normalized);
  } catch {
    const start = normalized.indexOf("{");
    const end = normalized.lastIndexOf("}");
    if (start !== -1 && end > start) {
      return JSON.parse(normalized.slice(start, end + 1));
    }
    throw new Error("model output is not valid JSON");
  }
}

function extractMessageText(content: unknown) {
  if (typeof content === "string") {
    return content;
  }

  if (Array.isArray(content)) {
    return content
      .map((part) => {
        if (part && typeof part === "object" && "text" in part) {
          const text = (part as { text?: unknown }).text;
          return typeof text === "string" ? text : "";
        }
        return "";
      })
      .join("");
  }

  return "";
}

async function generateScript(input: {
  materialName: string;
  vibe: Vibe;
  regenerateNonce?: string;
  apiKey: string;
}) {
  const client = createMiniMaxClient(input.apiKey);
  const response = await client.chat.completions.create({
    model: process.env.MINIMAX_MODEL || "MiniMax-M2.5",
    temperature: 0.9,
    messages: [
      { role: "system", content: buildSystemPrompt() },
      { role: "user", content: buildUserPrompt(input) },
    ],
  });

  const content = response.choices?.[0]?.message?.content;
  const outputText = extractMessageText(content);

  const payload = extractJsonPayload(outputText);
  return responseSchema.parse(payload);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = requestSchema.parse(body);
    const headerApiKey = req.headers.get("x-minimax-api-key")?.trim();
    const envApiKey = process.env.MINIMAX_API_KEY?.trim();
    const apiKey = headerApiKey || envApiKey;

    if (!apiKey) {
      return Response.json(
        { error: "MiniMax API key is missing. Set it in page settings or .env." },
        { status: 500 }
      );
    }

    const data = await generateScript({ ...parsed, apiKey });

    return Response.json({
      materialName: parsed.materialName,
      vibe: parsed.vibe,
      scripts: data,
      source: "llm",
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "unknown error";
    return Response.json({ error: message }, { status: 400 });
  }
}
