export type Locale = "en" | "es";

export const SITE_CONFIG = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://localswiftwhisper.com",
  downloadUrl: process.env.NEXT_PUBLIC_DOWNLOAD_URL || "",
  checkoutLifetimeUrl: process.env.NEXT_PUBLIC_CHECKOUT_LIFETIME_URL || "",
  checkoutCloudUrl: process.env.NEXT_PUBLIC_CHECKOUT_CLOUD_URL || "",
  supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "support@localswiftwhisper.com",
  installerFilename: "LocalSwiftWhisper_Setup_2.1.0.exe",
  installerSize: "77.87 MB",
  version: "2.1.0",
};

export const SUPPORTED_LANGUAGES_36 = [
  { code: "es-latam", country: "mx", en: "Spanish (LatAm)", es: "Español (LatAm)" },
  { code: "es", country: "es", en: "Spanish (Spain)", es: "Español (España)" },
  { code: "en", country: "us", en: "English", es: "Inglés" },
  { code: "pt", country: "br", en: "Portuguese", es: "Portugués" },
  { code: "fr", country: "fr", en: "French", es: "Francés" },
  { code: "de", country: "de", en: "German", es: "Alemán" },
  { code: "it", country: "it", en: "Italian", es: "Italiano" },
  { code: "ru", country: "ru", en: "Russian", es: "Ruso" },
  { code: "zh", country: "cn", en: "Chinese", es: "Chino" },
  { code: "ja", country: "jp", en: "Japanese", es: "Japonés" },
  { code: "ko", country: "kr", en: "Korean", es: "Coreano" },
  { code: "ar", country: "sa", en: "Arabic", es: "Árabe" },
  { code: "hi", country: "in", en: "Hindi", es: "Hindi" },
  { code: "nl", country: "nl", en: "Dutch", es: "Holandés" },
  { code: "pl", country: "pl", en: "Polish", es: "Polaco" },
  { code: "sv", country: "se", en: "Swedish", es: "Sueco" },
  { code: "tr", country: "tr", en: "Turkish", es: "Turco" },
  { code: "uk", country: "ua", en: "Ukrainian", es: "Ucraniano" },
  { code: "vi", country: "vn", en: "Vietnamese", es: "Vietnamita" },
  { code: "th", country: "th", en: "Thai", es: "Tailandés" },
  { code: "id", country: "id", en: "Indonesian", es: "Indonesio" },
  { code: "cs", country: "cz", en: "Czech", es: "Checo" },
  { code: "ro", country: "ro", en: "Romanian", es: "Rumano" },
  { code: "el", country: "gr", en: "Greek", es: "Griego" },
  { code: "hu", country: "hu", en: "Hungarian", es: "Húngaro" },
  { code: "da", country: "dk", en: "Danish", es: "Danés" },
  { code: "fi", country: "fi", en: "Finnish", es: "Finlandés" },
  { code: "no", country: "no", en: "Norwegian", es: "Noruego" },
  { code: "he", country: "il", en: "Hebrew", es: "Hebreo" },
  { code: "ms", country: "my", en: "Malay", es: "Malayo" },
  { code: "ca", country: "ad", en: "Catalan", es: "Catalán" },
  { code: "af", country: "za", en: "Afrikaans", es: "Afrikáans" },
  { code: "bn", country: "bd", en: "Bengali", es: "Bengalí" },
  { code: "fa", country: "ir", en: "Persian", es: "Persa" },
  { code: "bg", country: "bg", en: "Bulgarian", es: "Búlgaro" },
  { code: "hr", country: "hr", en: "Croatian", es: "Croata" },
];

export const TRANSLATIONS = {
  en: {
    nav: {
      demo: "Live Demo",
      features: "Features",
      compare: "vs Wispr Flow",
      pricing: "Pricing",
      faq: "FAQ",
      trialCta: "Free Trial",
      buyCta: "Buy Once — $29",
    },
    hero: {
      badge: "Windows 10 & 11 · Local-First Data · No Subscription Trap",
      titleLine1: "Dictate 3x faster anywhere.",
      titleLine2: "Own your voice tool forever.",
      subtitle:
        "Hold Ctrl + Win in Gmail, Slack, WhatsApp, Word, or VS Code. Speak naturally—or force live translation into 36 languages in ~0.3s on any Windows PC. History & audio stay 100% on your machine for a $29 one-time license.",
      ctaPrimary: "Get Lifetime License — $29",
      ctaSecondary: "Download 3-Day Free Trial",
      launchNote: "Launch price ($49 reg) · 2 Windows PCs · Instant trial (zero setup) · 14-day money-back guarantee",
      trustItems: [
        "100% Local History & Audio",
        "~0.3s Speed on Any PC",
        "36-Language Live Translation",
        "Lightweight Setup (77.87 MB)",
      ],
    },
    bento: {
      eyebrow: "Built for real daily speed, zero bloat",
      title: "Everything you actually need to type with your voice",
      subtitle:
        "No heavy 1.6 GB model downloads, no expensive GPU requirements, no forced $15/mo rent. Works in 10 seconds.",
      cards: [
        {
          title: "100% Local-First Data & Audio",
          desc: "Your dictation history, Opus audio recordings, dictionary, snippets, and notes stay strictly in %LOCALAPPDATA% on your PC. Zero accounts, zero cloud database.",
          tag: "Your Data Never Stored Online",
        },
        {
          title: "Forced Live 36-Language Output",
          desc: "Speak comfortably in Spanish or mix Spanish + English, and output fluent English, German, Russian, French, Portuguese, or Japanese right at the cursor.",
          tag: "Built-In Simultaneous Translator",
        },
        {
          title: "True Bilingual Code-Switching",
          desc: "Select multiple spoken languages. Say 'hoy revisamos el deployment del backend' and every word stays faithful without mangled accents.",
          tag: "Allowed-Language Guard",
        },
        {
          title: "Voice Snippets (Full & Inline)",
          desc: "Say 'mi enlace de reunión' alone or mid-sentence to instantly paste your full link, bank info, or signature—even without exact punctuation.",
          tag: "Works Mid-Sentence",
        },
        {
          title: "Keylogger-Free Dictionary & Selective Backup",
          desc: "Fix a proper noun or email once after pasting and LocalSwiftWhisper learns it safely—protected against overwriting normal words. Selective 1-click JSON backup & restore for Dictionary, Snippets, and History.",
          tag: "Portable JSON & CSV",
        },
        {
          title: "Instant Speed & Real Productivity Insights",
          desc: "Works immediately during your 3-day trial (~0.3s on any laptop with no GPU). Track real spoken WPM vs. typing, hours & keystrokes saved, peak hour, and translated languages locally.",
          tag: "~0.3s Speed · Real Insights",
        },
      ],
    },
    comparison: {
      eyebrow: "Why pay $180/year when you can own it?",
      title: "Compare LocalSwiftWhisper vs Wispr Flow & others",
      subtitle:
        "Stop renting your keyboard. Save over $330 in two years while keeping your transcripts 100% local on your PC and unlocking 36-language forced translation.",
      savingsBadge: "Save $331 in 2 years vs Wispr Flow",
      rows: [
        { label: "2-Year Total Cost", lsw: "$29 one-time", wispr: "~$360 ($15/mo)", superw: "$204 – $249.99", win: "$0 (basic)" },
        { label: "100% Local History & Audio", lsw: "Yes (PC-only SQLite)", wispr: "No (Cloud account)", superw: "Yes", win: "No" },
        { label: "~0.3s on Any Laptop (No GPU)", lsw: "Yes (Instant)", wispr: "Yes (Cloud)", superw: "Needs fast GPU/Mac", win: "Slow" },
        { label: "Forced 36-Lang Live Translation", lsw: "Yes (Any app)", wispr: "Transform EN only", superw: "Manual prompt modes", win: "No" },
        { label: "Multilingual Code-Switching", lsw: "Yes + Lang Guard", wispr: "Yes", superw: "Partial", win: "No" },
        { label: "Inline Voice Snippets", lsw: "Yes", wispr: "Yes", superw: "No", win: "No" },
        { label: "Exportable Dictionary (JSON/CSV)", lsw: "Yes", wispr: "No", superw: "No", win: "No" },
        { label: "Non-Admin Windows Installer", lsw: "Yes (77.87 MB .exe)", wispr: "Yes", superw: "Standard", win: "Built-in" },
      ],
    },
    pricing: {
      eyebrow: "Simple, transparent pricing",
      title: "Try instantly in 10 seconds. Pay $29 once to own it.",
      subtitle: "Zero API keys needed to try. For lifetime $0/mo usage, connect a free Groq key in 30s—or let us manage it.",
      plans: [
        {
          id: "trial",
          name: "3-Day Free Trial",
          price: "$0",
          period: "3 full days",
          desc: "Works immediately out of the box—no API key or credit card required. Test Ctrl + Win in your real apps.",
          badge: "Instant · Zero Setup",
          features: [
            "Lightweight Windows 10/11 app (77.87 MB)",
            "Ready to dictate & translate in 10 seconds",
            "36 languages + Code-Switching + Voice Snippets",
            "100% local history & auto-learning Dictionary",
          ],
          cta: "Download Trial Free",
        },
        {
          id: "lifetime",
          name: "Lifetime License",
          price: "$29",
          originalPrice: "$49",
          period: "one-time payment",
          desc: "Own LocalSwiftWhisper forever on 2 Windows PCs with $0 monthly fees using your own free personal Groq key.",
          badge: "Best Value · Launch Offer",
          highlighted: true,
          features: [
            "Unlocked forever on 2 Windows PCs",
            "30-second 1-click guide to connect a free Groq API key ($0/mo)",
            "Audio goes straight from your PC to your own key (zero middleman)",
            "100% local SQLite/Opus history + JSON/CSV export",
            "All v2.x updates + 14-day money-back guarantee",
          ],
          cta: "Buy Lifetime License — $29",
        },
        {
          id: "cloud",
          name: "Cloud Turbo Add-on",
          price: "$6.99",
          period: "/ month (or $59/yr)",
          desc: "Prefer zero API key setup at all? Let us host the ultra-fast Whisper + LLM turbo infrastructure for you.",
          badge: "Optional Plug & Play",
          features: [
            "Zero API keys ever (1-click instant activation)",
            "~0.28s cloud transcription & 36-lang forced translation",
            "Works identically on any laptop without GPU",
            "Priority support · Cancel anytime",
          ],
          cta: "Add Cloud Turbo — $6.99/mo",
        },
      ],
    },
    faq: {
      eyebrow: "Frequently Asked Questions",
      title: "Honest answers before you install",
      items: [
        {
          q: "Does LocalSwiftWhisper store my voice recordings or transcripts on your servers?",
          a: "Never. Your history, compressed OGG/Opus audio recordings, dictionary, snippets, and notes are stored 100% locally on your PC inside %LOCALAPPDATA%. There are no user accounts or cloud databases.",
        },
        {
          q: "How does the $29 one-time lifetime license work with zero monthly fees?",
          a: "During the 3-day trial, everything works instantly with zero configuration. To run forever with $0 monthly bills, our Settings screen guides you in 30 seconds (no credit card required) to plug in your own free personal Groq API key—so your audio goes straight from your PC to your private account with zero middleman.",
        },
        {
          q: "What if I don't want to create even a free Groq API key?",
          a: "You can add the optional Cloud Turbo plan ($6.99/mo) anytime for pure plug-and-play convenience—still less than half the $15/mo price of Wispr Flow.",
        },
        {
          q: "Why don't you force heavy 1.6 GB offline models on my PC?",
          a: "Local offline Whisper models either crawl at 8–15 seconds on regular laptop CPUs or crash without heavy 500 MB NVIDIA CUDA libraries. By focusing on ~0.3s Turbo inference + 100% local data ownership, LocalSwiftWhisper works reliably and fast on every Windows 10/11 PC.",
        },
        {
          q: "Can I speak in Spanish and automatically paste in English, German, or Russian?",
          a: "Yes! In Settings, pick your spoken language(s) and choose any of 36 languages under 'Always translate output to'. Speak naturally and LocalSwiftWhisper translates and pastes straight into WhatsApp, Outlook, Slack, or Word while protecting names and email addresses from your dictionary.",
        },
        {
          q: "Will mixing Spanish and English in the same sentence break the transcript?",
          a: "No. In normal bilingual mode, select both English and Spanish. Technical terms, code variables, and English phrases remain in English while Spanish stays in Spanish—backed by our allowed-language guard.",
        },
        {
          q: "Is there any keylogger or antivirus warning risk?",
          a: "Zero keyloggers. Auto-learning only inspects the active edit span briefly after pasting using official Windows UI Automation (UIA), and only saves rare proper nouns, brands, or email addresses—never common dictionary words.",
        },
        {
          q: "Can I back up my dictionary, snippets, and dictation history?",
          a: "Yes. Settings includes 1-click Selective JSON Backup & Restore (choose Dictionary, Snippets, and/or History individually or all together), plus CSV export.",
        },
        {
          q: "What happens if I reinstall Windows or switch to a new PC?",
          a: "Your $29 Lifetime License covers 2 Windows PCs with cryptographic Ed25519 activation. If you reinstall Windows on the same machine, your hardware ID is recognized automatically—and if you replace your laptop, you can deactivate the old slot in 1 click from Settings.",
        },
      ],
    },
    footer: {
      tagline: "Local-first AI voice dictation & 36-language live translation for Windows.",
      colProduct: "Product",
      colResources: "Legal & Support",
      rights: "All rights reserved.",
    },
  },
  es: {
    nav: {
      demo: "Demo en Vivo",
      features: "Funciones",
      compare: "vs Wispr Flow",
      pricing: "Precios",
      faq: "Preguntas",
      trialCta: "Prueba Gratis",
      buyCta: "Pago Único — $29",
    },
    hero: {
      badge: "Windows 10 y 11 · Datos 100% en tu PC · Sin Mensualidad Obligatoria",
      titleLine1: "Dicta 3x más rápido en cualquier app.",
      titleLine2: "Sé dueño de tu herramienta para siempre.",
      subtitle:
        "Mantén Ctrl + Win en Gmail, WhatsApp, Slack, Word o VS Code. Habla natural o traduce en vivo a 36 idiomas en ~0.3s en cualquier PC Windows. Tu historial y audios viven 100% en tu equipo por un pago único de $29 USD.",
      ctaPrimary: "Licencia Permanente — $29",
      ctaSecondary: "Descargar Prueba Gratis (3 Días)",
      launchNote: "Precio de lanzamiento ($49 regular) · 2 PCs Windows · Funciona al instalar · Garantía 14 días",
      trustItems: [
        "Historial y Audios 100% Locales",
        "~0.3s en Cualquier Notebook",
        "Traducción en Vivo a 36 Idiomas",
        "Instalador Liviano (77.87 MB)",
      ],
    },
    bento: {
      eyebrow: "Diseñado para velocidad real sin menús confusos",
      title: "Todo lo que de verdad necesitas para escribir con tu voz",
      subtitle:
        "Sin descargas pesadas de 1.6 GB, sin exigir tarjetas gráficas caras y sin suscripciones forzosas de $15/mes.",
      cards: [
        {
          title: "Datos y Audios 100% en tu Computador",
          desc: "Tu historial, grabaciones comprimidas en Opus, diccionario, snippets y notas se guardan únicamente en %LOCALAPPDATA%. Cero cuentas y cero base de datos en la nube.",
          tag: "Tu Historial Nunca Sale de tu PC",
        },
        {
          title: "Traductor Forzado en Vivo (36 Idiomas)",
          desc: "Habla cómodo en español (o mezclando español e inglés) y pega al instante en inglés, alemán, ruso, francés, portugués o japonés dentro de cualquier app.",
          tag: "Diferenciador Exclusivo",
        },
        {
          title: "Mezcla Bilingüe Real (Code-Switching)",
          desc: "Marca varios idiomas hablados. Di 'hoy revisamos el deployment del backend' y cada palabra queda exactamente en el idioma dicho.",
          tag: "Guardián de Idioma Activo",
        },
        {
          title: "Snippets de Voz (Completos o en Frase)",
          desc: "Di 'firma profesional' o 'mi enlace de reunión' solo o en medio de una oración para expandir plantillas, links o datos bancarios al instante.",
          tag: "Expansión Tolerante",
        },
        {
          title: "Diccionario Puro & Respaldo Selectivo",
          desc: "Si corriges un nombre o correo tras dictar, aprende automáticamente sin alterar palabras normales. Respaldo y restauración selectiva en JSON (Diccionario, Snippets e Historial) en 1 clic.",
          tag: "Portabilidad JSON / CSV",
        },
        {
          title: "Velocidad ~0.3s e Insights Reales",
          desc: "Funciona al instante durante tu prueba de 3 días en cualquier notebook sin GPU. Mide tu WPM real frente al teclado, horas y teclas ahorradas, hora pico e idiomas traducidos.",
          tag: "~0.3s Sin GPU · Insights Reales",
        },
      ],
    },
    comparison: {
      eyebrow: "¿Por qué pagar $180 USD al año si puedes pagarlo una vez?",
      title: "LocalSwiftWhisper vs Wispr Flow y la competencia",
      subtitle:
        "Deja de alquilar tu teclado. Ahorra más de $330 USD en dos años manteniendo tu historial 100% local en tu PC y traducción forzada a 36 idiomas.",
      savingsBadge: "Ahorras $331 USD en 2 años frente a Wispr Flow",
      rows: [
        { label: "Costo Total a 2 Años", lsw: "$29 pago único", wispr: "~$360 ($15/mes)", superw: "$204 – $249.99", win: "$0 (básico)" },
        { label: "Historial y Audios 100% Locales", lsw: "Sí (Solo tu PC)", wispr: "No (Nube/Cuenta)", superw: "Sí", win: "No" },
        { label: "~0.3s en Cualquier PC Sin GPU", lsw: "Sí (Instantáneo)", wispr: "Sí (Nube)", superw: "Exige GPU/Mac", win: "Lento" },
        { label: "Traducción Forzada 36 Idiomas", lsw: "Sí (En cualquier app)", wispr: "Solo Transform EN", superw: "Modos manuales", win: "No" },
        { label: "Mezcla Bilingüe Fiel (ES + EN)", lsw: "Sí + Guardián", wispr: "Sí", superw: "Parcial", win: "No" },
        { label: "Snippets de Voz en Frase", lsw: "Sí", wispr: "Sí", superw: "No", win: "No" },
        { label: "Diccionario Exportable (JSON/CSV)", lsw: "Sí", wispr: "No", superw: "No", win: "No" },
        { label: "Instalador Sin Permisos Admin", lsw: "Sí (77.87 MB .exe)", wispr: "Sí", superw: "Estándar", win: "Integrado" },
      ],
    },
    pricing: {
      eyebrow: "Precios Simples y Transparentes",
      title: "Pruébalo en 10 segundos al instalar. Paga $29 una sola vez.",
      subtitle: "Cero claves para probar. Para uso ilimitado sin mensualidades, conecta tu clave gratis de Groq en 30s — o elige Cloud Turbo.",
      plans: [
        {
          id: "trial",
          name: "Prueba Gratis 3 Días",
          price: "$0",
          period: "3 días completos",
          desc: "Funciona al instante al abrir la app — sin tarjeta y sin configurar nada. Prueba Ctrl + Win en tus apps reales.",
          badge: "Listo al Instalar",
          features: [
            "Instalador liviano para Windows 10/11 (77.87 MB)",
            "Dicta y traduce en 36 idiomas en ~0.3s sin setup",
            "Snippets de voz y bloc de Notas rápidas",
            "Historial y diccionario autoaprendido 100% local",
          ],
          cta: "Descargar Prueba Gratis",
        },
        {
          id: "lifetime",
          name: "Licencia Permanente",
          price: "$29",
          originalPrice: "$49",
          period: "pago único USD",
          desc: "Úsala para siempre en 2 PCs Windows sin mensualidades conectando tu propia API Key gratuita de Groq (guía de 30s).",
          badge: "Más Popular · Oferta Lanzamiento",
          highlighted: true,
          features: [
            "Desbloqueado de por vida en 2 computadores Windows",
            "Botón guía 30s para conectar tu clave gratis de Groq ($0/mes)",
            "Tu audio va directo a tu propia cuenta (cero intermediarios)",
            "Historial, audios y diccionario 100% locales + JSON/CSV",
            "Updates v2.x incluidos + Garantía de 14 días",
          ],
          cta: "Comprar Para Siempre — $29",
        },
        {
          id: "cloud",
          name: "Extra Cloud Turbo",
          price: "$6.99",
          period: "/ mes USD (o $59/año)",
          desc: "¿No quieres crear cuenta en Groq ni pegar ninguna clave? Nosotros te damos todo listo en 1 clic.",
          badge: "Opcional Cero Claves",
          features: [
            "Cero API Keys para siempre (plug & play)",
            "Transcripción y traducción forzada en ~0.28s",
            "Funciona igual en cualquier notebook sin GPU",
            "Soporte prioritario · Cancela cuando quieras",
          ],
          cta: "Activar Cloud Turbo — $6.99/mes",
        },
      ],
    },
    faq: {
      eyebrow: "Preguntas Frecuentes",
      title: "Todo claro y honesto antes de descargar",
      items: [
        {
          q: "¿LocalSwiftWhisper guarda mis audios o transcripciones en la nube?",
          a: "Jamás. Todo tu historial, grabaciones en formato Opus, diccionario, snippets y notas viven exclusivamente dentro de tu computador (%LOCALAPPDATA%). No existen cuentas de usuario ni bases de datos en nuestros servidores.",
        },
        {
          q: "¿Cómo funciona el pago único de $29 sin mensualidades?",
          a: "Durante los 3 días de prueba dictas al instante sin configurar nada. Para usarlo ilimitado de por vida con costo $0 al mes, en Configuración tienes un botón de 30 segundos para obtener gratis (sin tarjeta) tu propia API Key de Groq; desde ahí tu PC habla directo con tu cuenta privada sin pasar por nosotros.",
        },
        {
          q: "¿Y si prefiero pagar y olvidarme de configurar incluso esa clave gratuita?",
          a: "Para eso existe el complemento opcional Cloud Turbo ($6.99 USD/mes): todo incluido sin tocar API Keys, costando menos de la mitad que Wispr Flow ($15/mes).",
        },
        {
          q: "¿Por qué no obliga a bajar modelos pesados de 1.6 GB a mi PC?",
          a: "Los modelos locales pesados van lentos (8–15 segundos) en laptops sin tarjeta de video potente o fallan por librerías de sistema. Al combinar datos 100% locales en tu PC con el motor instantáneo Whisper Turbo (~0.3s), funciona rápido y sin fallos en cualquier Windows.",
        },
        {
          q: "¿Puedo hablar en español y que se pegue escrito en inglés, alemán o ruso?",
          a: "Sí. En Configuración dejas tus idiomas hablados y en 'Traducir siempre a otro idioma' eliges cualquiera de los 36 idiomas. Hablas normal y el texto traducido cae directo en WhatsApp, Outlook, Slack o Word respetando correos y nombres de tu diccionario.",
        },
        {
          q: "¿Si mezclo palabras en inglés hablando español las arruina?",
          a: "No. Al marcar Español + Inglés en 'Idiomas que hablo', nuestro motor multilingüe con guardián de idioma conserva los términos técnicos en inglés intactos dentro de tu frase en español.",
        },
        {
          q: "¿Usa algún keylogger para aprender palabras?",
          a: "No. Jamás registra tus teclas globales. Solo lee brevemente el campo recién pegado mediante Windows UI Automation oficial para detectar si corregiste un nombre propio o correo, protegiendo las palabras normales.",
        },
        {
          q: "¿Puedo respaldar mi diccionario, snippets e historial?",
          a: "Sí. En Configuración tienes Respaldo Selectivo en JSON (eliges exportar o importar Diccionario, Snippets y/o Historial juntos o por separado en 1 clic), además de exportación en CSV.",
        },
        {
          q: "¿Qué pasa si reinstalo Windows o cambio de computador?",
          a: "Tu Licencia Permanente de $29 cubre 2 PCs Windows con activación criptográfica Ed25519. Si reinstalas Windows en el mismo equipo, el sistema reconoce tu PC automáticamente sin consumir otro cupo; y si cambias de computador, puedes liberar tu cupo en 1 clic desde Configuración.",
        },
      ],
    },
    footer: {
      tagline: "Dictado por voz AI con privacidad local y traductor en vivo en 36 idiomas para Windows.",
      colProduct: "Producto",
      colResources: "Legal y Soporte",
      rights: "Todos los derechos reservados.",
    },
  },
} as const;
