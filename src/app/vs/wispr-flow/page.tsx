import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Languages, DollarSign } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ComparisonSection } from "@/components/ComparisonSection";
import { PricingSection } from "@/components/PricingSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/LandingPage";

export const metadata: Metadata = {
  title: "LocalSwiftWhisper vs Wispr Flow (2026): Private Windows Dictation Without Monthly Fees",
  description:
    "Looking for a Wispr Flow alternative for Windows with a one-time payment? Compare LocalSwiftWhisper ($29 once, local-first PC storage, 36-language live translation) vs Wispr Flow ($15/mo subscription).",
  keywords: [
    "wispr flow alternative windows",
    "wispr flow alternative one time payment",
    "wispr flow without subscription",
    "wispr flow byok alternative",
    "alternativa a wispr flow windows",
  ],
  alternates: {
    canonical: "/vs/wispr-flow",
  },
};

export default function VsWisprFlowPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar locale="en" />
      <main className="flex-1">
        <section className="mx-auto max-w-5xl px-4 pt-14 pb-10 text-center sm:px-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-[12px] font-bold text-blue-700">
            2026 Buyer Comparison · Windows 10 & 11
          </span>
          <h1 className="mt-5 text-4xl font-black tracking-tight text-[#111318] sm:text-5xl">
            Why switch from Wispr Flow to{" "}
            <span className="text-blue-600">LocalSwiftWhisper</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-relaxed text-zinc-600">
            Wispr Flow is great—until you realize you are paying <strong>$180/year forever</strong>, storing every transcript on company servers, and still missing a one-click 36-language live output translator.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 text-left sm:grid-cols-3">
            <div className="rounded-2xl border border-[#EAE8E3] bg-white p-5 space-y-2">
              <DollarSign size={20} className="text-emerald-600" />
              <h2 className="text-[16px] font-bold text-[#111318]">$29 once vs $360 over 2 years</h2>
              <p className="text-[13px] text-zinc-600">
                Own your Windows dictation software permanently on 2 PCs with your free Groq key instead of paying $15/mo forever.
              </p>
            </div>
            <div className="rounded-2xl border border-[#EAE8E3] bg-white p-5 space-y-2">
              <ShieldCheck size={20} className="text-blue-600" />
              <h2 className="text-[16px] font-bold text-[#111318]">Local-First Data Ownership</h2>
              <p className="text-[13px] text-zinc-600">
                Audio recordings, history, dictionary, and snippets stay strictly on your Windows PC—with zero user accounts or cloud database.
              </p>
            </div>
            <div className="rounded-2xl border border-[#EAE8E3] bg-white p-5 space-y-2">
              <Languages size={20} className="text-indigo-600" />
              <h2 className="text-[16px] font-bold text-[#111318]">Forced 36-Language Output</h2>
              <p className="text-[13px] text-zinc-600">
                Speak in Spanish or English and paste directly in German, Russian, French, Portuguese, or Japanese anywhere.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-6 py-3.5 text-[14.5px] font-bold text-white hover:bg-blue-700"
            >
              <span>Get Lifetime License — $29</span>
              <ArrowRight size={16} />
            </a>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-2xl border border-[#EAE8E3] bg-white px-6 py-3.5 text-[14.5px] font-bold text-[#111318]"
            >
              <span>Try Interactive Demo</span>
            </Link>
          </div>
        </section>

        <ComparisonSection locale="en" />

        <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
          <div className="rounded-3xl border border-[#EAE8E3] bg-white p-6 sm:p-8 space-y-4">
            <h2 className="text-2xl font-extrabold text-[#111318]">
              When Wispr Flow makes sense vs when LocalSwiftWhisper wins
            </h2>
            <ul className="space-y-2.5 text-[14px] text-zinc-700">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={16} className="mt-0.5 text-emerald-600 shrink-0" />
                <span>
                  <strong>Choose LocalSwiftWhisper</strong> if you use Windows 10/11, care about keeping history, recordings, and dictionary data strictly on your own PC, want a $29 one-time license for 2 PCs, or need live translation across 36 languages.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={16} className="mt-0.5 text-emerald-600 shrink-0" />
                <span>
                  <strong>Don&apos;t want to create even a free 30-second Groq key?</strong> Add optional Cloud Turbo ($6.99/mo) anytime for zero-setup convenience—still less than half the price of Wispr Flow.
                </span>
              </li>
            </ul>
          </div>
        </section>

        <PricingSection locale="en" />
        <FaqSection locale="en" />
      </main>
      <Footer locale="en" />
    </div>
  );
}
