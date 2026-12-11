import type { Metadata } from "next";
import { LandingPage } from "@/components/LandingPage";

export const metadata: Metadata = {
  title: "Alternativa a Wispr Flow para Windows — Dictado por Voz AI Privado y Traductor en 36 Idiomas",
  description:
    "La alternativa rápida y local-first a Wispr Flow para Windows 10 y 11 sin mensualidad obligatoria. Dicta con Ctrl+Win en ~0.3s, mezcla español e inglés o traduce en vivo a 36 idiomas por $29 USD pago único (2 PCs).",
  keywords: [
    "alternativa a wispr flow para windows",
    "alternativa a wispr flow sin suscripcion",
    "dictado por voz privado windows 11",
    "dictar en español y escribir en ingles windows",
    "programa de dictado por voz pago unico",
    "mejor programa para dictar texto en windows",
    "traductor de voz en tiempo real windows",
  ],
  alternates: {
    canonical: "/es",
    languages: {
      en: "/",
      es: "/es",
      "x-default": "/",
    },
  },
  openGraph: {
    locale: "es_419",
    url: "https://localswiftwhisper.com/es",
    title: "LocalSwiftWhisper — Alternativa Privada a Wispr Flow para Windows ($29 Pago Único)",
    description:
      "Dicta 3x más rápido en cualquier app de Windows en ~0.3s. Historial 100% local en tu PC + traductor forzado en vivo a 36 idiomas.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "LocalSwiftWhisper — Dictado por Voz AI para Windows",
      },
    ],
  },
};

export default function SpanishHomePage() {
  return <LandingPage locale="es" />;
}
