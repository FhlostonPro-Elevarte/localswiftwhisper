import type { Metadata } from "next";
import { LandingPage } from "@/components/LandingPage";

export const metadata: Metadata = {
  title: "Wispr Flow Alternative for Windows — Local-First AI Voice Dictation & 36-Language Translator",
  description:
    "Fast, private Wispr Flow alternative for Windows 10 & 11. Hold Ctrl+Win, dictate in ~0.3s on any PC, mix languages naturally, or translate live into 36 languages for a $29 one-time payment (2 PCs).",
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      es: "/es",
      "x-default": "/",
    },
  },
};

export default function HomePage() {
  return <LandingPage locale="en" />;
}
