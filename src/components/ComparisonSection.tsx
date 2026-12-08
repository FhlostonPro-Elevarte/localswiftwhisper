import React from "react";
import { Check, X, TrendingDown } from "lucide-react";
import { Locale, TRANSLATIONS } from "@/lib/content";

export function ComparisonSection({ locale }: { locale: Locale }) {
  const t = TRANSLATIONS[locale].comparison;

  return (
    <section id="compare" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
        <div className="max-w-2xl space-y-2">
          <p className="text-[12px] font-bold uppercase tracking-wider text-blue-600">
            {t.eyebrow}
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-[#111318] sm:text-4xl">
            {t.title}
          </h2>
          <p className="text-[15px] text-zinc-600">{t.subtitle}</p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-[13px] font-bold text-emerald-800">
          <TrendingDown size={16} className="text-emerald-600" />
          <span>{t.savingsBadge}</span>
        </div>
      </div>

      <div className="overflow-x-auto rounded-3xl border border-[#EAE8E3] bg-white shadow-sm">
        <table className="w-full min-w-[700px] text-left text-[13.5px]">
          <thead>
            <tr className="border-b border-[#EAE8E3] bg-[#FAF9F6]/70">
              <th className="px-5 py-4 font-bold text-zinc-600">
                {locale === "es" ? "Capacidad" : "Feature"}
              </th>
              <th className="bg-blue-50/70 px-5 py-4 font-extrabold text-blue-700">
                LocalSwiftWhisper
              </th>
              <th className="px-5 py-4 font-bold text-zinc-600">Wispr Flow</th>
              <th className="px-5 py-4 font-bold text-zinc-600">Superwhisper</th>
              <th className="px-5 py-4 font-bold text-zinc-600">Windows Win+H</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0EFEA]">
            {t.rows.map((row) => (
              <tr key={row.label} className="hover:bg-[#FAF9F6]/40">
                <td className="px-5 py-3.5 font-semibold text-[#111318]">{row.label}</td>
                <td className="bg-blue-50/35 px-5 py-3.5 font-bold text-blue-900">
                  <span className="inline-flex items-center gap-1.5">
                    <Check size={15} className="text-emerald-600 shrink-0" />
                    <span>{row.lsw}</span>
                  </span>
                </td>
                <td className="px-5 py-3.5 text-zinc-600">
                  {row.wispr.startsWith("No") ? (
                    <span className="inline-flex items-center gap-1 text-rose-600">
                      <X size={14} /> {row.wispr}
                    </span>
                  ) : (
                    row.wispr
                  )}
                </td>
                <td className="px-5 py-3.5 text-zinc-600">{row.superw}</td>
                <td className="px-5 py-3.5 text-zinc-500">{row.win}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
