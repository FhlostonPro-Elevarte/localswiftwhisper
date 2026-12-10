import { NextResponse } from "next/server";
import { enforceTurboRateLimit, getTurboConfig } from "@/lib/turboAuth";

export const runtime = "nodejs";

const MAX_AUDIO_BYTES = 3 * 1024 * 1024;

export async function POST(req: Request) {
  const cfg = getTurboConfig(req);
  if (cfg instanceof NextResponse) return cfg;

  const limited = enforceTurboRateLimit(`tr:${cfg.hwid}`, 12, 60);
  if (limited) return limited;

  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json({ error: "Invalid multipart form data." }, { status: 400 });
  }

  const file = formData.get("file");
  if (!file || !(file instanceof Blob)) {
    return NextResponse.json({ error: "Missing audio file." }, { status: 400 });
  }

  if (file.size === 0 || file.size > MAX_AUDIO_BYTES) {
    return NextResponse.json(
      { error: "Audio file exceeds maximum allowed size (3 MB)." },
      { status: 413 }
    );
  }

  const rawLang = formData.get("language");
  const language = typeof rawLang === "string" ? rawLang.trim().slice(0, 10) : "";

  const rawPrompt = formData.get("prompt");
  const prompt = typeof rawPrompt === "string" ? rawPrompt.trim().slice(0, 600) : "";

  const outbound = new FormData();
  const filename = file instanceof File && file.name ? file.name : "audio.ogg";
  outbound.append("file", file, filename);
  outbound.append("model", "whisper-large-v3-turbo");
  outbound.append("response_format", "verbose_json");
  outbound.append("temperature", "0");
  if (language) outbound.append("language", language);
  if (prompt) outbound.append("prompt", prompt);

  try {
    const groqRes = await fetch("https://api.groq.com/openai/v1/audio/transcriptions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${cfg.apiKey}`,
      },
      body: outbound,
    });

    if (!groqRes.ok) {
      const errText = await groqRes.text().catch(() => "");
      return NextResponse.json(
        { error: `Upstream ASR error (${groqRes.status}): ${errText.slice(0, 200)}` },
        { status: groqRes.status >= 500 ? 502 : groqRes.status }
      );
    }

    const data = (await groqRes.json()) as { text?: string; language?: string };
    return NextResponse.json({
      text: (data.text || "").trim(),
      language: (data.language || "").trim(),
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Network error";
    return NextResponse.json({ error: `Failed to reach ASR upstream: ${msg}` }, { status: 502 });
  }
}
