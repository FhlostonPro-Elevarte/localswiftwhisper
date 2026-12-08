import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/LandingPage";
import { SITE_CONFIG } from "@/lib/content";

export const metadata: Metadata = {
  title: "Refund Policy",
  description:
    "14-day money-back guarantee on LocalSwiftWhisper Lifetime Licenses and cancellation rules for Cloud Turbo subscriptions.",
  alternates: {
    canonical: "/refund",
  },
};

export default function RefundPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar locale="en" />
      <main className="flex-1 mx-auto w-full max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <article className="rounded-3xl border border-[#EAE8E3] bg-white p-8 sm:p-10 space-y-8">
          <header className="space-y-2 border-b border-[#EAE8E3] pb-6">
            <p className="text-[12px] font-bold uppercase tracking-wider text-blue-600">
              Guarantee &amp; Billing
            </p>
            <h1 className="text-3xl font-black tracking-tight text-[#111318] sm:text-4xl">
              Refund Policy
            </h1>
            <p className="text-[13px] text-zinc-500">Last updated: December 2026</p>
          </header>

          <section className="space-y-3 text-[14.5px] leading-relaxed text-zinc-700">
            <h2 className="text-lg font-bold text-[#111318]">
              1. 14-Day Money-Back Guarantee (Lifetime License)
            </h2>
            <p>
              We stand behind LocalSwiftWhisper. If you purchase a Lifetime License ($29 launch /
              $49 regular) and experience unresolved technical issues on your Windows PC—or
              simply decide it is not the right workflow for you—you can request a{" "}
              <strong>100% full refund within 14 calendar days</strong> of your purchase date.
            </p>
            <p>
              Once a refund is issued, the corresponding license key is permanently deactivated.
            </p>
          </section>

          <section className="space-y-3 text-[14.5px] leading-relaxed text-zinc-700">
            <h2 className="text-lg font-bold text-[#111318]">
              2. Cloud Turbo Monthly Subscription ($6.99/month)
            </h2>
            <p>
              You can cancel your optional Cloud Turbo monthly add-on at any time directly from
              your customer billing portal to stop all future charges. First-time Cloud Turbo
              subscriptions are eligible for a full refund within{" "}
              <strong>7 calendar days</strong> of the initial billing date if the service did
              not perform as expected. Subsequent monthly renewals are non-refundable once the
              billing cycle has started, though cancellation immediately prevents the next
              renewal.
            </p>
          </section>

          <section className="space-y-3 text-[14.5px] leading-relaxed text-zinc-700">
            <h2 className="text-lg font-bold text-[#111318]">
              3. How to Request a Refund
            </h2>
            <p>
              Email{" "}
              <a
                href={`mailto:${SITE_CONFIG.supportEmail}?subject=Refund%20Request`}
                className="font-semibold text-blue-600 hover:underline"
              >
                {SITE_CONFIG.supportEmail}
              </a>{" "}
              from the email address used at checkout and include your order ID (or purchase
              receipt). We respond within 24–48 business hours and process approved refunds
              immediately back to your original payment method via our Merchant of Record.
            </p>
          </section>

          <footer className="flex flex-wrap gap-4 border-t border-[#EAE8E3] pt-6 text-[13px] font-medium text-zinc-600">
            <Link href="/privacy" className="hover:text-blue-600">
              Privacy Policy →
            </Link>
            <Link href="/terms" className="hover:text-blue-600">
              Terms of Service →
            </Link>
          </footer>
        </article>
      </main>
      <Footer locale="en" />
    </div>
  );
}
