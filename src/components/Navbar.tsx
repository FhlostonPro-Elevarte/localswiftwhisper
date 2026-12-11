"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, Globe, ArrowRight } from "lucide-react";
import { Locale, TRANSLATIONS } from "@/lib/content";

interface NavbarProps {
  locale: Locale;
}

export function Navbar({ locale }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const t = TRANSLATIONS[locale].nav;
  const homePrefix = locale === "es" ? "/es" : "/";

  return (
    <header className="sticky top-0 z-40 border-b border-[#EAE8E3] bg-[#FAF9F6]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link href={locale === "es" ? "/es" : "/"} className="flex items-center gap-2.5">
          <img src="/logo.png" alt="LocalSwiftWhisper" className="h-8 w-8 rounded-lg object-contain" />
          <div className="leading-tight">
            <span className="block text-[15px] font-bold tracking-tight text-[#111318]">
              LocalSwiftWhisper
            </span>
            <span className="block text-[10.5px] font-medium text-emerald-700">
              v2.1 · Windows 10/11
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-[13.5px] font-medium text-zinc-600 md:flex">
          <Link href={`${homePrefix}#demo`} className="hover:text-[#111318] transition-colors">
            {t.demo}
          </Link>
          <Link href={`${homePrefix}#features`} className="hover:text-[#111318] transition-colors">
            {t.features}
          </Link>
          <Link href="/vs/wispr-flow" className="hover:text-[#111318] transition-colors">
            {t.compare}
          </Link>
          <Link href={`${homePrefix}#pricing`} className="hover:text-[#111318] transition-colors">
            {t.pricing}
          </Link>
          <Link href={`${homePrefix}#faq`} className="hover:text-[#111318] transition-colors">
            {t.faq}
          </Link>
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <Link
            href={locale === "es" ? "/" : "/es"}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#EAE8E3] bg-white px-2.5 py-1.5 text-[12px] font-semibold text-zinc-700 hover:border-zinc-400 transition-colors"
            title={locale === "es" ? "Switch to English" : "Cambiar a Español"}
          >
            <Globe size={13} />
            <span>{locale === "es" ? "EN" : "ES"}</span>
          </Link>
          <Link
            href={`${homePrefix}#pricing`}
            className="rounded-xl border border-[#EAE8E3] bg-white px-3.5 py-2 text-[13px] font-semibold text-[#111318] hover:bg-zinc-50 transition-colors"
          >
            {t.trialCta}
          </Link>
          <Link
            href={`${homePrefix}#pricing`}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-[13px] font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors"
          >
            <span>{t.buyCta}</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-zinc-700 md:hidden"
          aria-label="Toggle Menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#EAE8E3] bg-white px-4 py-4 space-y-3 md:hidden">
          <div className="flex flex-col gap-2 text-[14px] font-medium text-zinc-700">
            <Link href={`${homePrefix}#demo`} onClick={() => setOpen(false)}>
              {t.demo}
            </Link>
            <Link href={`${homePrefix}#features`} onClick={() => setOpen(false)}>
              {t.features}
            </Link>
            <Link href="/vs/wispr-flow" onClick={() => setOpen(false)}>
              {t.compare}
            </Link>
            <Link href={`${homePrefix}#pricing`} onClick={() => setOpen(false)}>
              {t.pricing}
            </Link>
            <Link href={`${homePrefix}#faq`} onClick={() => setOpen(false)}>
              {t.faq}
            </Link>
          </div>
          <div className="flex items-center gap-2 pt-2 border-t border-[#F0EFEA]">
            <Link
              href={locale === "es" ? "/" : "/es"}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#EAE8E3] px-3 py-2 text-[12.5px] font-semibold"
              onClick={() => setOpen(false)}
            >
              <Globe size={13} />
              <span>{locale === "es" ? "English" : "Español"}</span>
            </Link>
            <Link
              href={`${homePrefix}#pricing`}
              onClick={() => setOpen(false)}
              className="flex-1 text-center rounded-xl bg-blue-600 px-4 py-2 text-[13px] font-semibold text-white"
            >
              {t.buyCta}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
