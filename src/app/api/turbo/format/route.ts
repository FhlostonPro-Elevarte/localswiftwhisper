import { NextResponse } from "next/server";
import { enforceTurboRateLimit, getTurboConfig } from "@/lib/turboAuth";

export const runtime = "nodejs";

const GROQ_MODELS = ["qwen/qwen3.8-27b", "openai/gpt-oss-120b", "openai/gpt-oss-20b"] as const;

interface ChatMessage {
  role: string;
  content: string;
}

function stripThinkTags(text: string): string {
  return text.replace(/<think>[\s\S]*?<\/think>/gi, "").trim();
}

export async function POST(req: Request) {
  const cfg = getTurboConfig(req);
  if (cfg instanceof NextResponse) return cfg;

  const limited = enforceTurboRateLimit(`fmt:${cfg.hwid}`, 15, 80);
  if (limited) return limited;

  let body: { messages?: unknown };
  try {
    body = (await req.json()) as { messages?: unknown };
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  if (!Array.isArray(body.messages) || body.messages.length === 0 || body.messages.length > 8) {
    return NextResponse.json(
      { error: "messages must be an array of 1 to 8 items." },
      { status: 400 }
    );
  }

  let totalChars = 0;
  const sanitizedMessages: ChatMessage[] = [];
  for (const m of body.messages) {
    if (
      !m ||
      typeof m !== "object" ||
      typeof (m as ChatMessage).role !== "string" ||
      typeof (m as ChatMessage).content !== "string"
    ) {
      return NextResponse.json({ error: "Invalid message object." }, { status: 400 });
    }
    const role = (m as ChatMessage).role;
    if (!["system", "user", "assistant"].includes(role)) {
      return NextResponse.json({ error: "Unsupported message role." }, { status: 400 });
    }
    const content = (m as ChatMessage).content;
    totalChars += content.length;
    sanitizedMessages.push({ role, content });
  }

  if (totalChars > 12000) {
    return NextResponse.json({ error: "Payload exceeds 12,000 characters." }, { status: 413 });
  }

  let lastStatus = 502;
  let lastErr = "Upstream LLM failed.";

  for (const modelId of GROQ_MODELS) {
    try {
      const payload: Record<string, unknown> = {
        model: modelId,
        messages: sanitizedMessages,
        temperature: 0,
        max_tokens: 1024,
      };
      if (modelId.startsWith("qwen/")) {
        payload.reasoning_effort = "none";
      }

      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${cfg.apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        lastStatus = res.status >= 500 ? 502 : res.status;
        lastErr = (await res.text().catch(() => "")).slice(0, 200) || `HTTP ${res.status}`;
        continue;
      }

      const data = (await res.json()) as {
        choices?: Array<{ message?: { content?: string } }>;
      };
      const rawContent = data.choices?.[0]?.message?.content || "";
      const text = stripThinkTags(rawContent);
      if (text) {
        return NextResponse.json({ text, model: modelId });
      }
    } catch (err) {
      lastErr = err instanceof Error ? err.message : "Network error";
    }
  }

  return NextResponse.json({ error: lastErr }, { status: lastStatus });
}
