"use client";

import React from "react";
import { X, Download, ShieldCheck, KeyRound, Mail } from "lucide-react";
import { Locale, SITE_CONFIG } from "@/lib/content";

export type SelectedAction = "trial" | "lifetime" | "cloud" | null;

interface CheckoutModalProps {
  action: SelectedAction;
  locale: Locale;
  onClose: () => void;
}

export function CheckoutModal({ action, locale, onClose }: CheckoutModalProps) {
  if (!action) return null;

  const isTrial = action === "trial";
  const directUrl =
    action === "trial"
      ? SITE_CONFIG.downloadUrl
      : action === "lifetime"
      ? SITE_CONFIG.checkoutLifetimeUrl
      : SITE_CONFIG.checkoutCloudUrl;

  const title =
    locale === "es"
      ? isTrial
        ? "Descargar LocalSwiftWhisper v2.1 (Prueba Gratis)"
        : action === "lifetime"
        ? "Licencia Permanente LocalSwiftWhisper — $29 USD"
        : "Complemento Cloud Turbo — $6.99/mes"
      : isTrial
      ? "Download LocalSwiftWhisper v2.1 (3-Day Free Trial)"
      : action === "lifetime"
      ? "LocalSwiftWhisper Lifetime License — $29 USD"
      : "Cloud Turbo Add-on — $6.99/mo";

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-3xl border border-[#EAE8E3] bg-white p-6 shadow-2xl space-y-4"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <img src="/icon.png" alt="LSW" className="h-9 w-9 rounded-xl object-contain" />
            <div>
              <h3 className="text-[16px] font-bold text-[#111318]">{title}</h3>
              <p className="text-[12px] text-zinc-500">
                Windows 10 & 11 (x64) · {SITE_CONFIG.installerSize}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        <div className="rounded-2xl border border-[#EAE8E3] bg-[#FAF9F6] p-4 space-y-2 text-[13px] text-zinc-700">
          <p className="flex items-center gap-2 font-semibold text-[#111318]">
            <ShieldCheck size={15} className="text-emerald-600 shrink-0" />
            <span>
              {isTrial
                ? locale === "es"
                  ? `Instalador sin permisos de administrador (${SITE_CONFIG.installerSize})`
                  : `Non-admin per-user installer (${SITE_CONFIG.installerSize})`
                : locale === "es"
                ? "Entrega instantánea de licencia + enlace de descarga"
                : "Instant license key delivery + download link"}
            </span>
          </p>
          <p className="text-[12.5px] text-zinc-600 leading-relaxed">
            {directUrl
              ? locale === "es"
                ? "Haz clic abajo para continuar de forma segura."
                : "Click below to continue securely."
              : locale === "es"
              ? "El enlace directo de pasarela/descarga aún está pendiente de conectarse en variables de entorno (.env) de Vercel. Mientras tanto puedes descargar o solicitar tu acceso por soporte:"
              : "Direct checkout/download link is ready to be wired via Vercel environment variables (.env). In the meantime, contact support or complete Polar setup:"}
          </p>
          {isTrial && (
            <p className="text-[11.5px] text-amber-800 bg-amber-50 border border-amber-200/80 rounded-xl px-3 py-2 leading-relaxed">
              {locale === "es"
                ? 'Nota Windows SmartScreen: como es un build indie sin firma de pago, Windows puede mostrar "Windows protegió su PC". Haz clic en "Más información" → "Ejecutar de todas formas".'
                : 'Windows SmartScreen note: because this is an indie unsigned build, Windows may show "Windows protected your PC". Click "More info" → "Run anyway".'}
            </p>
          )}
        </div>

        {directUrl ? (
          <a
            href={directUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-[13.5px] font-bold text-white hover:bg-blue-700"
          >
            {isTrial ? <Download size={16} /> : <KeyRound size={16} />}
            <span>
              {isTrial
                ? `Download ${SITE_CONFIG.installerFilename}`
                : locale === "es"
                ? "Ir al pago seguro"
                : "Proceed to Secure Checkout"}
            </span>
          </a>
        ) : (
          <div className="space-y-2">
            <a
              href={`mailto:${SITE_CONFIG.supportEmail}?subject=${encodeURIComponent(title)}`}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#111318] px-4 py-3 text-[13px] font-bold text-white hover:bg-zinc-800"
            >
              <Mail size={15} />
              <span>{SITE_CONFIG.supportEmail}</span>
            </a>
            <p className="text-center font-mono text-[11px] text-zinc-400">
              env: {isTrial ? "NEXT_PUBLIC_DOWNLOAD_URL" : action === "lifetime" ? "NEXT_PUBLIC_CHECKOUT_LIFETIME_URL" : "NEXT_PUBLIC_CHECKOUT_CLOUD_URL"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
