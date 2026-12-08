import type { Metadata } from "next";
import { LandingPage } from "@/components/LandingPage";

export const metadata: Metadata = {
  title: "Alternativa a Wispr Flow para Windows — Dictado por Voz Offline y Traducción en 36 Idiomas",
  description:
    "La alternativa rápida y privada a Wispr Flow para Windows 10 y 11 sin mensualidad obligatoria. Dicta con Ctrl+Win, mezcla español e inglés o traduce en vivo a 36 idiomas por $29 USD pago único.",
  keywords: [
    "alternativa a wispr flow para windows",
    "alternativa a wispr flow sin suscripcion",
    "dictado por voz offline windows 11",
    "dictar en español y escribir en ingles windows",
    "programa de dictado por voz pago unico",
    "whisper windows app español",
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
    title: "LocalSwiftWhisper — Alternativa Offline a Wispr Flow para Windows ($29 Pago Único)",
    description:
      "Dicta 3x más rápido en cualquier app de Windows. 100% local y privado + traductor forzado en vivo a 36 idiomas.",
  },
};

export default function SpanishHomePage() {
  return <LandingPage locale="es" />;
}
