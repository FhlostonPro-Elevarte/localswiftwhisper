import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://localswiftwhisper.com"),
  title: {
    default: "LocalSwiftWhisper — Local-First AI Voice Dictation & 36-Language Translator for Windows",
    template: "%s | LocalSwiftWhisper",
  },
  description:
    "Fast, local-first Wispr Flow alternative for Windows 10/11. Hold Ctrl+Win, dictate or translate into 36 languages in ~0.3s on any PC. $29 one-time license with zero cloud storage.",
  keywords: [
    "wispr flow alternative windows",
    "local first voice dictation windows",
    "one time payment voice dictation",
    "live voice translator windows 36 languages",
    "byok whisper dictation windows app",
    "bilingual voice dictation spanish english",
    "alternativa a wispr flow windows",
    "dictado por voz privado windows",
  ],
  authors: [{ name: "LocalSwiftWhisper" }],
  creator: "LocalSwiftWhisper",
  publisher: "LocalSwiftWhisper",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    url: "https://localswiftwhisper.com",
    siteName: "LocalSwiftWhisper",
    title: "LocalSwiftWhisper — Local-First AI Voice Dictation & Live Translator for Windows",
    description:
      "Stop paying $15/mo forever. Dictate in ~0.3s on any Windows PC or translate live into 36 languages with 100% local history & zero cloud storage. $29 one-time lifetime license.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "LocalSwiftWhisper — Local-First AI Voice Dictation for Windows",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LocalSwiftWhisper — $29 Wispr Flow Alternative for Windows",
    description:
      "Local-first AI voice dictation + 36-language forced translation on Windows 10/11 in ~0.3s. Zero mandatory monthly fees.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/icon.png",
  },
};

const softwareJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://localswiftwhisper.com/#organization",
      name: "LocalSwiftWhisper",
      url: "https://localswiftwhisper.com",
      logo: "https://localswiftwhisper.com/logo.png",
      email: "support@localswiftwhisper.com",
      sameAs: ["https://github.com/FhlostonPro-Elevarte/localswiftwhisper"],
    },
    {
      "@type": "WebSite",
      "@id": "https://localswiftwhisper.com/#website",
      url: "https://localswiftwhisper.com",
      name: "LocalSwiftWhisper",
      inLanguage: ["en", "es"],
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://localswiftwhisper.com/#software",
      name: "LocalSwiftWhisper",
      applicationCategory: "UtilitiesApplication",
      applicationSubCategory: "Voice Dictation & Speech-to-Text Software",
      operatingSystem: "Windows 10, Windows 11",
      softwareVersion: "2.1.0",
      fileSize: "77.87MB",
      image: "https://localswiftwhisper.com/og-image.png",
      url: "https://localswiftwhisper.com",
      downloadUrl: "https://localswiftwhisper.com/#pricing",
      description:
        "Private, local-first AI voice dictation and 36-language simultaneous live translator for Windows 10 and 11 (~0.3s speed on any PC, 100% local history and audio storage).",
      featureList: [
        "Local-first data privacy: history, Opus audio, dictionary, and notes stay strictly in %LOCALAPPDATA%",
        "~0.3s instant dictation on any Windows 10/11 PC (works out-of-the-box during 3-day trial)",
        "Universal Ctrl+Win hold-to-speak pasting into any Windows app",
        "Forced real-time voice translation across 36 languages",
        "Multilingual code-switching preservation",
        "Inline and full-phrase Voice Snippets",
        "Keylogger-free UI Automation auto-learning dictionary with JSON/CSV export",
        "Real-time Productivity Insights (real WPM vs 40 WPM typing, hours saved, keystrokes saved, peak hour, translated language flags)",
        "1-click selective JSON backup & restore for Dictionary, Snippets, and History",
        "Portable 2-PC Ed25519 license with automatic reinstall recognition and 1-click PC deactivation",
      ],
      offers: [
        {
          "@type": "Offer",
          name: "3-Day Free Trial",
          price: "0",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
        },
        {
          "@type": "Offer",
          name: "Lifetime License (2 Windows PCs · BYOK Free Groq Key)",
          price: "29.00",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
        },
        {
          "@type": "Offer",
          name: "Cloud Turbo Add-on (Monthly Optional)",
          price: "6.99",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}>
      <head>
        <link rel="alternate" type="text/markdown" title="AI Context Index" href="/llms.txt" />
        <link rel="alternate" type="text/markdown" title="Full Specification" href="/localswiftwhisper.md" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[#FAF9F6] text-[#111318] antialiased selection:bg-blue-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
