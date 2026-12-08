import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Languages,
  Sparkles,
  Zap,
  BookOpen,
  Gauge,
  ArrowRight,
  Download,
  CheckCircle2,
} from "lucide-react";
import { Locale, SITE_CONFIG, SUPPORTED_LANGUAGES_36, TRANSLATIONS } from "@/lib/content";
import { Navbar } from "./Navbar";
import { InteractiveDemo } from "./InteractiveDemo";
import { ComparisonSection } from "./ComparisonSection";
import { PricingSection } from "./PricingSection";
import { FaqSection } from "./FaqSection";

const CARD_ICONS = [ShieldCheck, Languages, Sparkles, Zap, BookOpen, Gauge];

export function Footer({ locale }: { locale: Locale }) {
  const f = TRANSLATIONS[locale].footer;
  return (
    <footer className="border-t border-[#EAE8E3] bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-12 sm:px-6 md:grid-cols-12">
        <div className="md:col-span-5 space-y-3">
          <div className="flex items-center gap-2.5">
            <img src="/logo.png" alt="LocalSwiftWhisper" className="h-8 w-8 rounded-lg object-contain" />
            <span className="text-[15px] font-bold text-[#111318]">LocalSwiftWhisper</span>
          </div>
          <p className="max-w-sm text-[13px] leading-relaxed text-zinc-600">{f.tagline}</p>
          <p className="text-[12px] text-zinc-400">
            © {new Date().getFullYear()} LocalSwiftWhisper · {SITE_CONFIG.supportEmail}
          </p>
        </div>

        <div className="md:col-span-4 space-y-2.5">
          <p className="text-[11.5px] font-bold uppercase tracking-wider text-zinc-400">
            {f.colProduct}
          </p>
          <ul className="space-y-2 text-[13px] font-medium text-zinc-600">
            <li>
              <Link href="/" className="hover:text-blue-600">
                English Home
              </Link>
            </li>
            <li>
              <Link href="/es" className="hover:text-blue-600">
                Versión en Español
              </Link>
            </li>
            <li>
              <Link href="/vs/wispr-flow" className="hover:text-blue-600">
                LocalSwiftWhisper vs Wispr Flow
              </Link>
            </li>
            <li>
              <Link href="/features/offline-whisper-dictation-windows" className="hover:text-blue-600">
                Offline Whisper Dictation (Windows 11)
              </Link>
            </li>
            <li>
              <Link href="/features/live-voice-translator-windows" className="hover:text-blue-600">
                36-Language Live Voice Translator
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3 space-y-2.5">
          <p className="text-[11.5px] font-bold uppercase tracking-wider text-zinc-400">
            {f.colResources}
          </p>
          <ul className="space-y-2 text-[13px] font-medium text-zinc-600">
            <li>
              <Link href="/privacy" className="hover:text-blue-600">
                {locale === "es" ? "Política de Privacidad" : "Privacy Policy"}
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-blue-600">
                {locale === "es" ? "Términos de Servicio" : "Terms of Service"}
              </Link>
            </li>
            <li>
              <Link href="/refund" className="hover:text-blue-600">
                {locale === "es" ? "Política de Reembolsos" : "Refund Policy"}
              </Link>
            </li>
            <li>
              <a href={`mailto:${SITE_CONFIG.supportEmail}`} className="hover:text-blue-600">
                {locale === "es" ? "Contacto y Soporte" : "Contact Support"}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export function LandingPage({ locale }: { locale: Locale }) {
  const t = TRANSLATIONS[locale];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar locale={locale} />

      <main className="flex-1">
        {/* HERO */}
        <section className="mx-auto max-w-5xl px-4 pt-14 pb-8 text-center sm:px-6 sm:pt-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/90 px-3.5 py-1 text-[12px] font-semibold text-emerald-800">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>{t.hero.badge}</span>
          </div>

          <h1 className="mt-6 text-4xl font-black tracking-tight text-[#111318] sm:text-6xl sm:leading-[1.08]">
            {t.hero.titleLine1}
            <span className="block text-blue-600">{t.hero.titleLine2}</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-[16px] leading-relaxed text-zinc-600 sm:text-[18px]">
            {t.hero.subtitle}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#pricing"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 px-6 py-4 text-[15px] font-bold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition-all sm:w-auto"
            >
              <span>{t.hero.ctaPrimary}</span>
              <ArrowRight size={17} />
            </a>
            <a
              href="#pricing"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-[#EAE8E3] bg-white px-6 py-4 text-[15px] font-bold text-[#111318] hover:border-zinc-400 transition-all sm:w-auto"
            >
              <Download size={17} />
              <span>{t.hero.ctaSecondary}</span>
            </a>
          </div>

          <p className="mt-4 text-[12.5px] font-medium text-zinc-500">{t.hero.launchNote}</p>

          {/* Trust bar */}
          <div className="mt-10 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {t.hero.trustItems.map((item) => (
              <div
                key={item}
                className="flex items-center justify-center gap-2 rounded-2xl border border-[#EAE8E3] bg-white px-3 py-2.5 text-[12px] font-semibold text-zinc-700"
              >
                <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>

        {/* SIMULADOR INTERACTIVO */}
        <InteractiveDemo locale={locale} />

        {/* BENTO DE 6 BENEFICIOS REALES */}
        <section id="features" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="mx-auto mb-12 max-w-2xl text-center space-y-2">
            <p className="text-[12px] font-bold uppercase tracking-wider text-blue-600">
              {t.bento.eyebrow}
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#111318] sm:text-4xl">
              {t.bento.title}
            </h2>
            <p className="text-[15px] text-zinc-600">{t.bento.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {t.bento.cards.map((card, i) => {
              const Icon = CARD_ICONS[i % CARD_ICONS.length];
              return (
                <article
                  key={card.title}
                  className="flex flex-col justify-between rounded-3xl border border-[#EAE8E3] bg-white p-6 shadow-xs hover:border-blue-300 transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                        <Icon size={20} />
                      </div>
                      <span className="rounded-full bg-[#FAF9F6] border border-[#EAE8E3] px-2.5 py-0.5 text-[11px] font-semibold text-zinc-600">
                        {card.tag}
                      </span>
                    </div>
                    <h3 className="text-[17px] font-bold text-[#111318]">{card.title}</h3>
                    <p className="text-[13.5px] leading-relaxed text-zinc-600">{card.desc}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 36 IDIOMAS SOPORTADOS */}
        <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="rounded-3xl border border-[#EAE8E3] bg-white p-6 sm:p-8 space-y-5">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-xl font-extrabold text-[#111318]">
                  {locale === "es"
                    ? "36 idiomas para dictar, mezclar o traducir en vivo"
                    : "36 languages to dictate, mix, or translate live"}
                </h2>
                <p className="text-[13.5px] text-zinc-600">
                  {locale === "es"
                    ? "Habla en español o inglés y fuerza la salida en cualquiera de estos idiomas con un clic."
                    : "Speak in your native tongue and force instant output into any of these languages."}
                </p>
              </div>
              <Link
                href="/features/live-voice-translator-windows"
                className="text-[13px] font-bold text-blue-600 hover:underline shrink-0"
              >
                {locale === "es" ? "Ver guía de traducción →" : "Explore live translator →"}
              </Link>
            </div>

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
                  <span>{locale === "es" ? l.es : l.en}</span>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* COMPARATIVA */}
        <ComparisonSection locale={locale} />

        {/* PRICING + CHECKOUT MODAL */}
        <PricingSection locale={locale} />

        {/* FAQ + SCHEMA */}
        <FaqSection locale={locale} />

        {/* CTA FINAL */}
        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
          <div className="rounded-3xl bg-[#0F1117] px-6 py-12 text-center text-white sm:px-12">
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
              {locale === "es"
                ? "Dicta hoy. Paga una vez. Sin ataduras."
                : "Dictate today. Pay once. No subscription lock-in."}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-[15px] text-zinc-300">
              {locale === "es"
                ? "Instala LocalSwiftWhisper v2.0 en 30 segundos sin permisos de administrador y prueba Ctrl + Win en tus propias apps."
                : "Install LocalSwiftWhisper v2.0 in 30 seconds without admin rights and test Ctrl + Win in your real apps."}
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#pricing"
                className="inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-6 py-3.5 text-[14.5px] font-bold text-white hover:bg-blue-500"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowRight size={16} />
              </a>
              <a
                href="#pricing"
                className="inline-flex items-center gap-2 rounded-2xl border border-zinc-700 bg-zinc-900 px-6 py-3.5 text-[14.5px] font-bold text-zinc-100 hover:border-zinc-500"
              >
                <Download size={16} />
                <span>{t.hero.ctaSecondary}</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer locale={locale} />
    </div>
  );
}
