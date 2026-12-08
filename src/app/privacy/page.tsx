import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/LandingPage";
import { SITE_CONFIG } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How LocalSwiftWhisper handles voice data in 100% offline mode, optional Cloud Turbo mode, licensing, and payments.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar locale="en" />
      <main className="flex-1 mx-auto w-full max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <article className="rounded-3xl border border-[#EAE8E3] bg-white p-8 sm:p-10 space-y-8">
          <header className="space-y-2 border-b border-[#EAE8E3] pb-6">
            <p className="text-[12px] font-bold uppercase tracking-wider text-blue-600">
              Legal &amp; Privacy
            </p>
            <h1 className="text-3xl font-black tracking-tight text-[#111318] sm:text-4xl">
              Privacy Policy
            </h1>
            <p className="text-[13px] text-zinc-500">Last updated: December 2026</p>
          </header>

          <section className="space-y-3 text-[14.5px] leading-relaxed text-zinc-700">
            <h2 className="text-lg font-bold text-[#111318]">
              1. 100% Offline Local Mode (Default Privacy)
            </h2>
            <p>
              When using LocalSwiftWhisper in Local Mode, all voice capture, Faster-Whisper
              speech recognition, and optional local LLM formatting run exclusively on your
              Windows PC&apos;s GPU or CPU. Audio clips, transcripts, personal dictionary entries,
              voice snippets, and quick notes are stored locally on your machine under{" "}
              <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[12.5px]">
                %LOCALAPPDATA%\LocalSwiftWhisper
              </code>
              .
            </p>
            <p>
              LocalSwiftWhisper contains zero dictation telemetry and does not use background
              keyloggers. Silent vocabulary auto-learning operates strictly through local
              Windows UI Automation events on your device.
            </p>
          </section>

          <section className="space-y-3 text-[14.5px] leading-relaxed text-zinc-700">
            <h2 className="text-lg font-bold text-[#111318]">
              2. Optional Cloud Mode &amp; Bring-Your-Own-Key
            </h2>
            <p>
              If you explicitly enable the optional Cloud Turbo mode or enter your own API key
              (such as Groq or Gemini), only the short audio snippet or text required to complete
              that dictation or translation request is transmitted over encrypted HTTPS solely
              to process and return your result.
            </p>
            <p>
              LocalSwiftWhisper does not sell user data, does not display ads, and does not use
              your dictations to train proprietary AI models.
            </p>
          </section>

          <section className="space-y-3 text-[14.5px] leading-relaxed text-zinc-700">
            <h2 className="text-lg font-bold text-[#111318]">
              3. Payments &amp; Software Licensing
            </h2>
            <p>
              Purchases are processed by our third-party Merchant of Record (such as Polar.sh or
              Lemon Squeezy), which collects billing details and handles global tax compliance.
              LocalSwiftWhisper never sees or stores your credit card number or full payment
              credentials.
            </p>
            <p>
              To activate and enforce the 2-PC device limit on a paid license, we process only
              your license key, purchase email metadata, and an anonymous SHA-256 hardware
              identifier (HWID) generated on your PC.
            </p>
          </section>

          <section className="space-y-3 text-[14.5px] leading-relaxed text-zinc-700">
            <h2 className="text-lg font-bold text-[#111318]">
              4. Website Analytics &amp; Cookies
            </h2>
            <p>
              Our website may use privacy-friendly, aggregate analytics (without invasive
              cross-site ad tracking) to measure page performance and download demand.
            </p>
          </section>

          <section className="space-y-3 text-[14.5px] leading-relaxed text-zinc-700">
            <h2 className="text-lg font-bold text-[#111318]">
              5. Contact &amp; Data Deletion Requests
            </h2>
            <p>
              You can delete all local recordings, transcripts, and dictionary data anytime
              directly from the LocalSwiftWhisper desktop app or by removing your local app
              folder. For license or data deletion requests, email{" "}
              <a
                href={`mailto:${SITE_CONFIG.supportEmail}`}
                className="font-semibold text-blue-600 hover:underline"
              >
                {SITE_CONFIG.supportEmail}
              </a>
              .
            </p>
          </section>

          <footer className="flex flex-wrap gap-4 border-t border-[#EAE8E3] pt-6 text-[13px] font-medium text-zinc-600">
            <Link href="/terms" className="hover:text-blue-600">
              Terms of Service →
            </Link>
            <Link href="/refund" className="hover:text-blue-600">
              Refund Policy →
            </Link>
          </footer>
        </article>
      </main>
      <Footer locale="en" />
    </div>
  );
}
