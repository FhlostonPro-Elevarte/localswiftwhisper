"use client";

import React, { useEffect, useState } from "react";
import { RotateCcw, Sparkles, Zap, Languages, Mic } from "lucide-react";
import { Locale } from "@/lib/content";

type DemoTab = "forced" | "codeswitch" | "snippets";

interface TargetLangDemo {
  code: string;
  country: string;
  labelEn: string;
  labelEs: string;
  output: string;
}

const TARGET_LANGS: TargetLangDemo[] = [
  {
    code: "en",
    country: "us",
    labelEn: "English",
    labelEs: "Inglés",
    output: "Hi Fhloston team, tomorrow at 3 PM we review the launch. Send files to soporte@empresa.com.",
  },
  {
    code: "de",
    country: "de",
    labelEn: "German",
    labelEs: "Alemán",
    output: "Hallo Fhloston-Team, morgen um 15 Uhr prüfen wir den Launch. Dateien an soporte@empresa.com senden.",
  },
  {
    code: "ru",
    country: "ru",
    labelEn: "Russian",
    labelEs: "Ruso",
    output: "Привет, команда Fhloston, завтра в 15:00 мы проверяем запуск. Отправьте файлы на soporte@empresa.com.",
  },
  {
    code: "fr",
    country: "fr",
    labelEn: "French",
    labelEs: "Francés",
    output: "Bonjour l'équipe Fhloston, demain à 15 h nous révisons le lancement. Envoyez à soporte@empresa.com.",
  },
  {
    code: "pt",
    country: "br",
    labelEn: "Portuguese",
    labelEs: "Portugués",
    output: "Olá equipe Fhloston, amanhã às 15h revisamos o lançamento. Enviem os arquivos para soporte@empresa.com.",
  },
  {
    code: "ja",
    country: "jp",
    labelEn: "Japanese",
    labelEs: "Japonés",
    output: "Fhlostonチームの皆さん、明日15時にローンチを確認します。ファイルは soporte@empresa.com まで送ってください。",
  },
];

export function InteractiveDemo({ locale }: { locale: Locale }) {
  const [tab, setTab] = useState<DemoTab>("forced");
  const [targetIdx, setTargetIdx] = useState(0);
  const [typedLen, setTypedLen] = useState(999);
  const [animKey, setAnimKey] = useState(0);

  const spokenText =
    tab === "forced"
      ? locale === "es"
        ? '"Hola equipo Fhloston, mañana a las tres revisamos el lanzamiento. Envíen archivos a soporte arroba empresa punto com."'
        : '"Hola equipo Fhloston, mañana a las tres revisamos el lanzamiento. Envíen archivos a soporte arroba empresa punto com."'
      : tab === "codeswitch"
      ? '"Hola team, hoy hacemos el deployment del backend en Vercel y morgen früh hacemos QA en local."'
      : '"Hola Carlos, aquí te dejo mi enlace de reunión y quedo atento. Firma profesional."';

  const outputText =
    tab === "forced"
      ? TARGET_LANGS[targetIdx].output
      : tab === "codeswitch"
      ? "Hola team, hoy hacemos el deployment del backend en Vercel y morgen früh hacemos QA en local."
      : "Hola Carlos, aquí te dejo https://cal.com/tu-usuario y quedo atento.\n\nSaludos cordiales,\nCristóbal · Director";

  useEffect(() => {
    setTypedLen(0);
    const id = setInterval(() => {
      setTypedLen((prev) => {
        if (prev >= outputText.length) {
          clearInterval(id);
          return prev;
        }
        return prev + 3;
      });
    }, 18);
    return () => clearInterval(id);
  }, [tab, targetIdx, animKey, outputText]);

  const currentLang = TARGET_LANGS[targetIdx];

  return (
    <section id="demo" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="overflow-hidden rounded-3xl border border-zinc-800 bg-[#0F1117] text-white shadow-2xl">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800/90 px-5 py-4 sm:px-7">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setTab("forced")}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-[12.5px] font-semibold transition-all cursor-pointer ${
                tab === "forced"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-zinc-900 text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <Languages size={14} />
              <span>{locale === "es" ? "1. Traducción Forzada (36 Idiomas)" : "1. Forced 36-Lang Translation"}</span>
            </button>
            <button
              type="button"
              onClick={() => setTab("codeswitch")}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-[12.5px] font-semibold transition-all cursor-pointer ${
                tab === "codeswitch"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-zinc-900 text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <Sparkles size={14} />
              <span>{locale === "es" ? "2. Mezcla Bilingüe Fiel" : "2. Bilingual Code-Switching"}</span>
            </button>
            <button
              type="button"
              onClick={() => setTab("snippets")}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-[12.5px] font-semibold transition-all cursor-pointer ${
                tab === "snippets"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-zinc-900 text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <Zap size={14} />
              <span>{locale === "es" ? "3. Voice Snippets en Frase" : "3. Inline Voice Snippets"}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setAnimKey((k) => k + 1)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-[12px] font-medium text-zinc-300 hover:border-zinc-500 cursor-pointer"
          >
            <RotateCcw size={12} />
            <span>{locale === "es" ? "Repetir demo" : "Replay"}</span>
          </button>
        </div>

        {/* Selector de idioma destino para modo Traducción Forzada */}
        {tab === "forced" && (
          <div className="flex flex-wrap items-center gap-2 border-b border-zinc-800/70 bg-zinc-950/60 px-5 py-3 sm:px-7">
            <span className="text-[11.5px] font-semibold uppercase tracking-wider text-zinc-400 mr-1">
              {locale === "es" ? "Forzar salida a:" : "Force output into:"}
            </span>
            {TARGET_LANGS.map((l, idx) => {
              const active = idx === targetIdx;
              return (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => setTargetIdx(idx)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[12px] font-semibold transition-all cursor-pointer ${
                    active
                      ? "border-blue-500 bg-blue-600/20 text-white"
                      : "border-zinc-800 bg-zinc-900/70 text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  <img
                    src={`https://flagcdn.com/w40/${l.country}.png`}
                    alt={l.code}
                    className="h-3 w-4 rounded-[2px] object-cover"
                  />
                  <span>{locale === "es" ? l.labelEs : l.labelEn}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Split Spoken -> Output */}
        <div className="grid grid-cols-1 gap-6 p-5 sm:p-7 lg:grid-cols-12">
          {/* Izquierda: lo que dices */}
          <div className="lg:col-span-5 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                  <Mic size={13} />
                  <span>{locale === "es" ? "Tú hablas (Ctrl + Win)" : "You speak (Hold Ctrl + Win)"}</span>
                </span>
                <kbd className="rounded-md border border-zinc-700 bg-zinc-800 px-2 py-0.5 font-mono text-[11px] text-zinc-300">
                  CTRL + WIN
                </kbd>
              </div>
              <p className="text-[14px] leading-relaxed text-zinc-200">{spokenText}</p>
            </div>

            {/* Píldora flotante simulada */}
            <div className="flex items-center justify-between rounded-full border border-zinc-700/80 bg-[#181B24] px-4 py-2 shadow-lg">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500 animate-pulse" />
                <span className="text-[11.5px] font-semibold text-zinc-300">
                  {locale === "es" ? "Escuchando en RAM..." : "Listening in RAM..."}
                </span>
              </div>
              <div className="flex items-center gap-1 h-4">
                {[0.1, 0.25, 0.05, 0.35, 0.15, 0.3].map((delay, i) => (
                  <span
                    key={i}
                    style={{ animationDelay: `${delay}s` }}
                    className="voice-bar h-3.5 w-1 rounded-full bg-blue-500"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Derecha: lo que se pega en cualquier app */}
          <div className="lg:col-span-7 rounded-2xl border border-blue-500/30 bg-[#141824] p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span className="text-[11px] font-bold uppercase tracking-wider text-blue-300">
                    {locale === "es"
                      ? "Pegado al instante en Outlook / WhatsApp / Word"
                      : "Pasted instantly into Outlook / Slack / Word"}
                  </span>
                </div>
                {tab === "forced" && (
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-blue-600/20 border border-blue-500/40 px-2 py-0.5 text-[11px] font-semibold text-blue-200">
                    <img
                      src={`https://flagcdn.com/w40/${currentLang.country}.png`}
                      alt={currentLang.code}
                      className="h-3 w-4 rounded-[2px] object-cover"
                    />
                    <span>{locale === "es" ? currentLang.labelEs : currentLang.labelEn}</span>
                  </span>
                )}
              </div>

              <div className="min-h-[86px] rounded-xl border border-zinc-800/80 bg-[#0B0D13] p-4 font-sans text-[15px] leading-relaxed text-zinc-100 whitespace-pre-wrap">
                {outputText.slice(0, typedLen)}
                <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-blue-500 align-middle" />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-zinc-400">
              <span>
                {tab === "forced"
                  ? locale === "es"
                    ? "✓ Diccionario protegido ('Fhloston' y correos @ intactos)"
                    : "✓ Protected dictionary ('Fhloston' & emails preserved)"
                  : tab === "codeswitch"
                  ? locale === "es"
                    ? "✓ Mezcla ES + EN + DE sin traducción accidental"
                    : "✓ ES + EN + DE preserved word-for-word"
                  : locale === "es"
                  ? "✓ Snippet expandido automáticamente dentro de la frase"
                  : "✓ Snippet expanded seamlessly inside your sentence"}
              </span>
              <span className="font-mono text-emerald-400">~0.28s · Zero keylogger</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
