import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/LandingPage";
import { SITE_CONFIG } from "@/lib/content";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "License terms, 2-PC lifetime activation rules, optional Cloud Turbo subscription terms, and acceptable use for LocalSwiftWhisper.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar locale="en" />
      <main className="flex-1 mx-auto w-full max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <article className="rounded-3xl border border-[#EAE8E3] bg-white p-8 sm:p-10 space-y-8">
          <header className="space-y-2 border-b border-[#EAE8E3] pb-6">
            <p className="text-[12px] font-bold uppercase tracking-wider text-blue-600">
              Legal &amp; Licensing
            </p>
            <h1 className="text-3xl font-black tracking-tight text-[#111318] sm:text-4xl">
              Terms of Service
            </h1>
            <p className="text-[13px] text-zinc-500">Last updated: December 2026</p>
          </header>

          <section className="space-y-3 text-[14.5px] leading-relaxed text-zinc-700">
            <h2 className="text-lg font-bold text-[#111318]">
              1. Software License (Lifetime Plan)
            </h2>
            <p>
              Purchasing a LocalSwiftWhisper Lifetime License ($29 launch price / $49 regular
              price) grants you a perpetual, non-exclusive, non-transferable license to install
              and use LocalSwiftWhisper for personal or commercial work on up to{" "}
              <strong>2 Windows 10/11 PCs</strong> per license key.
            </p>
            <p>
              Your lifetime license unlocks all desktop features permanently—local SQLite/Opus
              history, 36-language dictionary/forced translation, snippets, notes, UI Automation
              auto-learning, and direct BYOK support (such as your own free Groq API key)—plus minor
              updates within the v2.x release cycle.
            </p>
          </section>

          <section className="space-y-3 text-[14.5px] leading-relaxed text-zinc-700">
            <h2 className="text-lg font-bold text-[#111318]">2. 3-Day Free Trial</h2>
            <p>
              LocalSwiftWhisper offers a 3-day free trial without requiring a credit card or API
              key setup so you can verify microphone compatibility, ~0.3s speed, and translation
              accuracy on your Windows system before purchasing (subject to fair-use daily trial
              quotas).
            </p>
          </section>

          <section className="space-y-3 text-[14.5px] leading-relaxed text-zinc-700">
            <h2 className="text-lg font-bold text-[#111318]">
              3. Optional Cloud Turbo Add-on ($6.99/month)
            </h2>
            <p>
              The Cloud Turbo Add-on is an optional recurring monthly subscription providing
              managed low-latency cloud speech-to-text and LLM translation without configuring
              your own API keys. You may cancel anytime from your billing portal; access remains
              active until the end of your current billing period.
            </p>
            <p>
              Managed cloud access is subject to reasonable human-dictation fair use and may be
              throttled or suspended in the event of automated scraping, credential sharing, or
              abusive API traffic.
            </p>
          </section>

          <section className="space-y-3 text-[14.5px] leading-relaxed text-zinc-700">
            <h2 className="text-lg font-bold text-[#111318]">
              4. Acceptable Use &amp; Restrictions
            </h2>
            <p>
              You agree not to redistribute or resell the LocalSwiftWhisper installer as your own
              product, publish or share private license keys publicly, reverse engineer licensing
              checks, or bypass device activation limits.
            </p>
          </section>

          <section className="space-y-3 text-[14.5px] leading-relaxed text-zinc-700">
            <h2 className="text-lg font-bold text-[#111318]">
              5. Disclaimer &amp; Limitation of Liability
            </h2>
            <p>
              LocalSwiftWhisper is provided &ldquo;as is&rdquo; without warranties of any kind.
              Because voice recognition and machine translation can occasionally produce errors,
              you are responsible for reviewing dictated or translated text before sending
              critical communications. To the maximum extent permitted by law, total liability is
              limited to the amount you paid for LocalSwiftWhisper in the preceding 12 months.
            </p>
            <p>
              Questions? Contact{" "}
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
            <Link href="/privacy" className="hover:text-blue-600">
              Privacy Policy →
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
