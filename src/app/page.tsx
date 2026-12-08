import type { Metadata } from "next";
import { LandingPage } from "@/components/LandingPage";

export const metadata: Metadata = {
  title: "Wispr Flow Alternative for Windows — Offline Voice Dictation & 36-Language Live Translation",
  description:
    "Best offline Wispr Flow alternative for Windows 10 & 11. Dictate in any app with Ctrl+Win, mix languages naturally, or translate live into 36 languages for a $29 one-time payment.",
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
