import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Cpu, Lock, FileJson, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { PricingSection } from "@/components/PricingSection";
import { Footer } from "@/components/LandingPage";

export const metadata: Metadata = {
  title: "Offline Whisper Voice Dictation Software for Windows 10 & 11",
  description:
    "Run Faster-Whisper voice-to-text 100% locally on Windows 10/11 with automatic NVIDIA CUDA GPU or int8 CPU acceleration. Zero cloud uploads, zero keyloggers, $29 one-time license.",
  keywords: [
    "offline whisper dictation software windows 11",
    "local ai voice to text windows nvidia gpu",
    "private dictation software without cloud windows",
    "faster whisper windows desktop app gui",
    "offline dictation for lawyers doctors windows",
  ],
  alternates: {
    canonical: "/features/offline-whisper-dictation-windows",
  },
};

export default function OfflineWhisperFeaturePage() {
  const pillars = [
    {
      icon: ShieldCheck,
      title: "Zero Audio Leaves Your PC",
      desc: "In Local mode, Faster-Whisper and optional Qwen 2.5 GGUF execute purely on your Windows machine. Ideal for legal briefs, clinical notes, NDA codebases, and executive comms.",
    },
    {
      icon: Cpu,
      title: "Auto-Tuned for NVIDIA GPU & CPU",
      desc: "Detects CUDA GPUs automatically to run Whisper Turbo in float16 in fractions of a second, or quantized int8 models cleanly on laptops without a dedicated GPU.",
    },
    {
      icon: Lock,
      title: "Keylogger-Free UI Automation",
      desc: "Instead of risky global keyboard hooks, auto-learning reads only the freshly pasted edit box via Windows UIA to capture names, brands, and emails.",
    },
    {
      icon: FileJson,
      title: "Local Opus Archive + JSON/CSV Export",
      desc: "Audio snippets compress ~10x smaller in OGG/Opus in %LOCALAPPDATA% with configurable 7/30/90-day auto-purge and full JSON/CSV dictionary portability.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar locale="en" />
      <main className="flex-1">
        <section className="mx-auto max-w-5xl px-4 pt-14 pb-10 text-center sm:px-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-[12px] font-bold text-emerald-800">
            100% On-Device Speech-to-Text · Windows 10 & 11
          </span>
          <h1 className="mt-5 text-4xl font-black tracking-tight text-[#111318] sm:text-5xl">
            Offline Whisper Voice Dictation for{" "}
            <span className="text-blue-600">Privacy-First Windows Teams</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-relaxed text-zinc-600">
            Get near-instant Faster-Whisper transcription right at your cursor in Word, Outlook, Slack, Notion, or VS Code—with zero cloud dependency and no $15/mo tax.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-6 py-3.5 text-[14.5px] font-bold text-white hover:bg-blue-700"
            >
              <span>Download Trial or Buy ($29)</span>
              <ArrowRight size={16} />
            </a>
            <Link
              href="/vs/wispr-flow"
              className="inline-flex items-center gap-2 rounded-2xl border border-[#EAE8E3] bg-white px-6 py-3.5 text-[14.5px] font-bold text-[#111318]"
            >
              <span>Compare vs Wispr Flow</span>
            </Link>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {pillars.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="rounded-3xl border border-[#EAE8E3] bg-white p-6 space-y-2.5"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                    <Icon size={20} />
                  </div>
                  <h2 className="text-[17px] font-bold text-[#111318]">{p.title}</h2>
                  <p className="text-[13.5px] leading-relaxed text-zinc-600">{p.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        <PricingSection locale="en" />
      </main>
      <Footer locale="en" />
    </div>
  );
}
