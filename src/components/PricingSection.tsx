"use client";

import React, { useState } from "react";
import { CheckCircle2, ArrowRight, Download, ShieldCheck } from "lucide-react";
import { Locale, TRANSLATIONS } from "@/lib/content";
import { CheckoutModal, SelectedAction } from "./CheckoutModal";

export function PricingSection({ locale }: { locale: Locale }) {
  const t = TRANSLATIONS[locale].pricing;
  const [selectedAction, setSelectedAction] = useState<SelectedAction>(null);

  return (
    <section id="pricing" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mx-auto mb-12 max-w-2xl text-center space-y-2.5">
        <p className="text-[12px] font-bold uppercase tracking-wider text-blue-600">
          {t.eyebrow}
        </p>
        <h2 className="text-3xl font-extrabold tracking-tight text-[#111318] sm:text-4xl">
          {t.title}
        </h2>
        <p className="text-[15px] text-zinc-600">{t.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {t.plans.map((plan) => {
          const isHighlighted = "highlighted" in plan && plan.highlighted;
          const originalPrice = "originalPrice" in plan ? plan.originalPrice : undefined;
          const actionId = plan.id as SelectedAction;

          return (
            <div
              key={plan.id}
              className={`flex flex-col justify-between rounded-3xl p-6 sm:p-7 transition-all ${
                isHighlighted
                  ? "border-2 border-blue-600 bg-[#0F1117] text-white shadow-2xl lg:-translate-y-2"
                  : "border border-[#EAE8E3] bg-white text-[#111318] shadow-xs"
              }`}
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                      isHighlighted
                        ? "bg-blue-600 text-white"
                        : plan.id === "trial"
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-zinc-100 text-zinc-700"
                    }`}
                  >
                    {plan.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-extrabold tracking-tight">{plan.name}</h3>
                  <p className={`mt-1.5 text-[13.5px] leading-relaxed ${isHighlighted ? "text-zinc-300" : "text-zinc-600"}`}>
                    {plan.desc}
                  </p>
                </div>

                <div className="flex items-baseline gap-2.5 pt-1">
                  {originalPrice && (
                    <span className="text-lg font-bold text-zinc-400 line-through">
                      {originalPrice}
                    </span>
                  )}
                  <span className="text-4xl font-black tracking-tight">{plan.price}</span>
                  <span className={`text-[13px] font-medium ${isHighlighted ? "text-zinc-400" : "text-zinc-500"}`}>
                    {plan.period}
                  </span>
                </div>

                <ul className="space-y-2.5 pt-2">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-[13.5px]">
                      <CheckCircle2
                        size={16}
                        className={`mt-0.5 shrink-0 ${
                          isHighlighted ? "text-emerald-400" : "text-emerald-600"
                        }`}
                      />
                      <span className={isHighlighted ? "text-zinc-200" : "text-zinc-700"}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => setSelectedAction(actionId)}
                className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-[14px] font-bold transition-all cursor-pointer ${
                  isHighlighted
                    ? "bg-blue-600 text-white hover:bg-blue-500 shadow-lg"
                    : plan.id === "trial"
                    ? "bg-[#111318] text-white hover:bg-zinc-800"
                    : "border border-[#EAE8E3] bg-[#FAF9F6] text-[#111318] hover:border-zinc-400"
                }`}
              >
                {plan.id === "trial" ? <Download size={16} /> : null}
                <span>{plan.cta}</span>
                {plan.id !== "trial" ? <ArrowRight size={16} /> : null}
              </button>
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12.5px] font-medium text-zinc-500">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck size={15} className="text-emerald-600" />
          <span>
            {locale === "es"
              ? "Garantía de reembolso de 14 días sin preguntas"
              : "14-day no-questions-asked money-back guarantee"}
          </span>
        </span>
        <span>·</span>
        <span>
          {locale === "es"
            ? "Windows 10 & 11 (x64) · Instalador verificado sin UAC"
            : "Windows 10 & 11 (x64) · Non-admin verified setup"}
        </span>
      </div>

      <CheckoutModal
        action={selectedAction}
        locale={locale}
        onClose={() => setSelectedAction(null)}
      />
    </section>
  );
}
