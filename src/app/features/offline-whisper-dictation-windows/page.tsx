import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Cpu, Lock, FileJson, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { PricingSection } from "@/components/PricingSection";
import { Footer } from "@/components/LandingPage";

export const metadata: Metadata = {
  title: "Private Local-First AI Voice Dictation for Windows 10 & 11 (Zero Cloud History)",
  description:
    "Private Wispr Flow alternative for Windows 10/11. Store 100% of your audio clips, history, dictionary, and snippets locally on your PC while transcribing in ~0.3s via your own free Groq API key or instant Cloud Turbo. $29 one-time license.",
  keywords: [
    "private dictation software windows 11",
    "local-first ai voice to text windows",
    "wispr flow alternative without monthly fee",
    "whisper voice dictation own api key windows",
    "private dictation for lawyers doctors windows",
  ],
  alternates: {
    canonical: "/features/offline-whisper-dictation-windows",
  },
};

export default function OfflineWhisperFeaturePage() {
  const pillars = [
    {
      icon: ShieldCheck,
      title: "100% Local History, Audio & Dictionary",
      desc: "Unlike cloud suites that store every recording on company servers, your transcripts, OGG/Opus audio clips, snippets, and dictionary stay strictly in %LOCALAPPDATA% on your PC.",
    },
    {
      icon: Cpu,
      title: "~0.3s Speed on Any Laptop (No GPU Needed)",
      desc: "Instead of forcing heavy 1.6 GB downloads or expensive NVIDIA GPUs that fail on thin laptops, LocalSwiftWhisper runs Whisper Large-v3-Turbo in ~0.3s on any Windows 10/11 PC.",
    },
    {
      icon: Lock,
      title: "Direct BYOK Privacy & Zero Keyloggers",
      desc: "Connect your own free Groq API key in 30 seconds so audio travels directly from your PC to your private account—plus Windows UIA auto-learning with zero keyboard hooks.",
    },
    {
      icon: FileJson,
      title: "Local Opus Archive + JSON/CSV Export",
      desc: "Audio clips compress ~10x smaller in OGG/Opus locally with configurable 7/30/90-day auto-purge and full JSON/CSV dictionary portability.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar locale="en" />
      <main className="flex-1">
        <section className="mx-auto max-w-5xl px-4 pt-14 pb-10 text-center sm:px-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-[12px] font-bold text-emerald-800">
            Local-First Privacy · Any Windows 10 &amp; 11 PC
          </span>
          <h1 className="mt-5 text-4xl font-black tracking-tight text-[#111318] sm:text-5xl">
            Private Local-First Voice Dictation Without{" "}
            <span className="text-blue-600">Cloud Storage or Monthly Rent</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-relaxed text-zinc-600">
            Why LocalSwiftWhisper v2.1 pairs 100% local PC data ownership with ~0.3s Whisper Turbo speed—works instantly out-of-the-box for 3 days, then runs forever for $29 one-time using your free personal Groq key (or optional $6.99/mo Cloud Turbo).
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
