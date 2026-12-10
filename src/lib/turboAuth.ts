import { NextResponse } from "next/server";

interface BucketState {
  minuteCount: number;
  minuteResetAt: number;
  dayCount: number;
  dayResetAt: number;
}

const globalBuckets = globalThis as typeof globalThis & {
  __lswTurboBuckets?: Map<string, BucketState>;
};

const buckets = globalBuckets.__lswTurboBuckets || new Map<string, BucketState>();
globalBuckets.__lswTurboBuckets = buckets;

export function getTurboConfig(req: Request): { apiKey: string; hwid: string } | NextResponse {
  const apiKey = (process.env.GROQ_API_KEY || "").trim();
  if (!apiKey) {
    return NextResponse.json(
      { error: "Turbo transcription service not configured on server." },
      { status: 503 }
    );
  }

  const hwid = (req.headers.get("x-lsw-hwid") || "").trim();
  if (!/^[a-zA-Z0-9_-]{12,64}$/.test(hwid)) {
    return NextResponse.json(
      { error: "Missing or invalid hardware identifier (x-lsw-hwid)." },
      { status: 400 }
    );
  }

  return { apiKey, hwid };
}

export function enforceTurboRateLimit(
  bucketKey: string,
  maxPerMinute: number,
  maxPerDay: number
): NextResponse | null {
  const now = Date.now();
  if (buckets.size > 5000) {
    for (const [k, v] of buckets.entries()) {
      if (v.dayResetAt <= now) buckets.delete(k);
    }
  }

  const existing = buckets.get(bucketKey);
  const state: BucketState = existing
    ? { ...existing }
    : {
        minuteCount: 0,
        minuteResetAt: now + 60_000,
        dayCount: 0,
        dayResetAt: now + 86_400_000,
      };

  if (now >= state.minuteResetAt) {
    state.minuteCount = 0;
    state.minuteResetAt = now + 60_000;
  }
  if (now >= state.dayResetAt) {
    state.dayCount = 0;
    state.dayResetAt = now + 86_400_000;
  }

  if (state.minuteCount >= maxPerMinute || state.dayCount >= maxPerDay) {
    buckets.set(bucketKey, state);
    return NextResponse.json(
      {
        error:
          "Trial quota reached. Connect your free Groq API key in Settings for unlimited dictation.",
      },
      { status: 429 }
    );
  }

  state.minuteCount += 1;
  state.dayCount += 1;
  buckets.set(bucketKey, state);
  return null;
}
