import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { InteractiveDemo } from "@/components/InteractiveDemo";
import { PricingSection } from "@/components/PricingSection";
import { Footer } from "@/components/LandingPage";
import { SUPPORTED_LANGUAGES_36 } from "@/lib/content";

export const metadata: Metadata = {
  title: "Real-Time 36-Language Voice Translator & Bilingual Dictation for Windows",
  description:
    "Speak in Spanish or English and force live translation directly into German, Russian, French, Portuguese, Japanese, or English in any Windows textbox. Works offline or in Cloud Turbo.",
  keywords: [
    "real time voice translator windows app",
    "dictate in spanish type in english windows",
    "bilingual voice dictation spanish english code switching",
    "voice to text translator 36 languages windows",
    "traductor de voz en tiempo real windows",
  ],
  alternates: {
    canonical: "/features/live-voice-translator-windows",
  },
};

export default function LiveTranslatorFeaturePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar locale="en" />
      <main className="flex-1">
        <section className="mx-auto max-w-5xl px-4 pt-14 pb-6 text-center sm:px-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-[12px] font-bold text-blue-700">
            Dual Language Engine · 36 Languages with Real Flags
          </span>
          <h1 className="mt-5 text-4xl font-black tracking-tight text-[#111318] sm:text-5xl">
            Speak Naturally.{" "}
            <span className="text-blue-600">Type in 36 Languages Instantly.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-relaxed text-zinc-600">
            Switch effortlessly between <strong>Bilingual Code-Switching</strong> (keep Spanish & English mixed cleanly) and <strong>Forced Output Translation</strong> (speak Spanish, paste fluent German, Russian, English, or Japanese right in WhatsApp, Outlook, or Slack).
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-6 py-3.5 text-[14.5px] font-bold text-white hover:bg-blue-700"
            >
              <span>Start 3-Day Free Trial</span>
              <ArrowRight size={16} />
            </a>
            <Link
              href="/es"
              className="inline-flex items-center gap-2 rounded-2xl border border-[#EAE8E3] bg-white px-6 py-3.5 text-[14.5px] font-bold text-[#111318]"
            >
              <span>Ver página en Español</span>
            </Link>
          </div>
        </section>

        <InteractiveDemo locale="en" />

        <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
          <div className="rounded-3xl border border-[#EAE8E3] bg-white p-6 sm:p-8 space-y-5">
            <h2 className="text-2xl font-extrabold text-[#111318]">
              How Forced Translation beats standard Whisper
            </h2>
            <p className="text-[14.5px] leading-relaxed text-zinc-600">
              Passing a foreign language flag directly into raw Whisper causes phonetic hallucinations when you speak Spanish or English. LocalSwiftWhisper solves this cleanly: Faster-Whisper first captures your spoken language(s) accurately with an allowed-language guard, protects proper nouns and email addresses from your dictionary, and translates the exact meaning into your chosen target language in ~0.3s.
            </p>
            <div className="flex flex-wrap gap-2">
              {SUPPORTED_LANGUAGES_36.map((l) => (
                <span
                  key={l.code}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#EAE8E3] bg-[#FAF9F6] px-2.5 py-1 text-[12px] font-medium text-zinc-700"
                >
                  <img
                    src={`https://flagcdn.com/w40/${l.country}.png`}
                    alt={l.code}
                    loading="lazy"
                    className="h-3 w-4 rounded-[2px] object-cover"
                  />
                  <span>{l.en}</span>
                </span>
              ))}
            </div>
          </div>
        </section>

        <PricingSection locale="en" />
      </main>
      <Footer locale="en" />
    </div>
  );
}
