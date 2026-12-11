import React from "react";
import { ChevronDown } from "lucide-react";
import { Locale, TRANSLATIONS } from "@/lib/content";

export function FaqSection({ locale }: { locale: Locale }) {
  const t = TRANSLATIONS[locale].faq;

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <section id="faq" className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="mb-10 text-center space-y-2">
        <p className="text-[12px] font-bold uppercase tracking-wider text-blue-600">
          {t.eyebrow}
        </p>
        <h2 className="text-3xl font-extrabold tracking-tight text-[#111318] sm:text-4xl">
          {t.title}
        </h2>
      </div>

      <div className="divide-y divide-[#EAE8E3] rounded-3xl border border-[#EAE8E3] bg-white px-6 shadow-xs">
        {t.items.map((item, idx) => (
          <details name="lsw-faq" key={item.q} open={idx === 0} className="group py-4">
            <summary className="flex w-full list-none items-center justify-between gap-4 py-1.5 text-left cursor-pointer [&::-webkit-details-marker]:hidden">
              <span className="text-[15px] font-bold text-[#111318]">{item.q}</span>
              <ChevronDown
                size={18}
                className="shrink-0 text-zinc-400 transition-transform group-open:rotate-180 group-open:text-blue-600"
              />
            </summary>
            <p className="mt-2 pb-1 text-[14px] leading-relaxed text-zinc-600">
              {item.a}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
