export type Locale = "en" | "es";

export const SITE_CONFIG = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://localswiftwhisper.com",
  downloadUrl: process.env.NEXT_PUBLIC_DOWNLOAD_URL || "",
  checkoutLifetimeUrl: process.env.NEXT_PUBLIC_CHECKOUT_LIFETIME_URL || "",
  checkoutCloudUrl: process.env.NEXT_PUBLIC_CHECKOUT_CLOUD_URL || "",
  supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "support@localswiftwhisper.com",
  installerFilename: "LocalSwiftWhisper_Setup_2.0.0.exe",
  installerSize: "97.9 MB",
  version: "2.0.0",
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
      badge: "Windows 10 & 11 · 100% Offline-First · No Subscription Trap",
      titleLine1: "Dictate 3x faster anywhere.",
      titleLine2: "Own your voice tool forever.",
      subtitle:
        "Hold Ctrl + Win in Gmail, Slack, WhatsApp, Word, or VS Code. Speak naturally—even mixing languages—or force real-time translation into 36 languages in ~0.3s. Runs locally on your PC for a $29 one-time payment.",
      ctaPrimary: "Get Lifetime License — $29",
      ctaSecondary: "Download 3-Day Free Trial",
      launchNote: "Launch price ($49 reg) · 2 Windows PCs · 14-day money-back guarantee · No credit card for trial",
      trustItems: [
        "100% Offline Faster-Whisper",
        "36-Language Live Translation",
        "Zero Keyloggers (UI Automation)",
        "Non-Admin Installer (~98 MB)",
      ],
    },
    bento: {
      eyebrow: "Built for real daily speed, zero bloat",
      title: "Everything you actually need to type with your voice",
      subtitle:
        "No confusing menus, no forced cloud subscriptions, no robotic Windows dictation. Just instant, accurate writing everywhere.",
      cards: [
        {
          title: "100% Private Local Whisper + GPU",
          desc: "Transcriptions run directly in RAM on your NVIDIA CUDA GPU or quantized int8 CPU. Audio never leaves your computer unless you opt in.",
          tag: "Zero Cloud Dependency",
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
          title: "Keylogger-Free Self-Learning Dictionary",
          desc: "Fix a proper noun or email once after pasting and LocalSwiftWhisper saves it as pure vocabulary—protected against overwriting normal words. Export/import JSON & CSV anytime.",
          tag: "Portable JSON & CSV",
        },
        {
          title: "Zero-Latency Paste Pipeline",
          desc: "Text is pasted immediately while Opus audio compression and productivity insights (words/min, hours saved, 14-day streak) are stored in the background.",
          tag: "~0.3s Perceived Speed",
        },
      ],
    },
    comparison: {
      eyebrow: "Why pay $180/year when you can own it?",
      title: "Compare LocalSwiftWhisper vs Wispr Flow & others",
      subtitle:
        "Stop renting your keyboard. Save over $330 in two years while unlocking 36-language forced translation and true offline privacy.",
      savingsBadge: "Save $331 in 2 years vs Wispr Flow",
      rows: [
        { label: "2-Year Total Cost", lsw: "$29 one-time", wispr: "~$360 ($15/mo)", superw: "$204 – $249.99", win: "$0 (basic)" },
        { label: "100% Offline Mode (No Internet)", lsw: "Yes (Default)", wispr: "No (Cloud only)", superw: "Yes", win: "Partial" },
        { label: "Forced 36-Lang Live Translation", lsw: "Yes (Any app)", wispr: "Transform EN only", superw: "Manual prompt modes", win: "No" },
        { label: "Multilingual Code-Switching", lsw: "Yes + Lang Guard", wispr: "Yes", superw: "Partial", win: "No" },
        { label: "Inline Voice Snippets", lsw: "Yes", wispr: "Yes", superw: "No", win: "No" },
        { label: "Exportable Dictionary (JSON/CSV)", lsw: "Yes", wispr: "No", superw: "No", win: "No" },
        { label: "Non-Admin Windows Installer", lsw: "Yes (1 unified .exe)", wispr: "Yes", superw: "Standard", win: "Built-in" },
      ],
    },
    pricing: {
      eyebrow: "Simple, transparent hybrid pricing",
      title: "Pay once for local power. Upgrade only if you want hosted Cloud Turbo.",
      subtitle: "No surprise renewals. Zero API keys required on any plan.",
      plans: [
        {
          id: "trial",
          name: "3-Day Free Trial",
          price: "$0",
          period: "3 full days",
          desc: "Test Ctrl + Win across your real Windows apps before spending a cent.",
          badge: "No Credit Card",
          features: [
            "Full Windows 10/11 desktop app (~98 MB)",
            "Offline Faster-Whisper + 36 languages",
            "Voice Snippets & Scratchpad Notes",
            "Auto-learning Dictionary + JSON/CSV export",
          ],
          cta: "Download Trial Free",
        },
        {
          id: "lifetime",
          name: "Lifetime Local License",
          price: "$29",
          originalPrice: "$49",
          period: "one-time payment",
          desc: "Own LocalSwiftWhisper permanently on 2 Windows PCs with zero monthly bills.",
          badge: "Best Value · Launch Offer",
          highlighted: true,
          features: [
            "Everything in Free Trial — unlocked forever",
            "2 Windows PCs included (personal or work)",
            "100% Offline Local LLM formatting & 36-lang translation",
            "NVIDIA CUDA GPU auto-acceleration + all v2.x updates",
            "14-day money-back guarantee",
          ],
          cta: "Buy Lifetime License — $29",
        },
        {
          id: "cloud",
          name: "Cloud Turbo Add-on",
          price: "$6.99",
          period: "/ month (or $59/yr)",
          desc: "Optional hosted ultra-fast Whisper + high-capacity LLM translation for thin laptops without GPU.",
          badge: "Optional Add-On",
          features: [
            "Zero user API key management (plug & play)",
            "~0.28s cloud transcription & 36-lang forced translation",
            "Ideal for ultrabooks without dedicated graphics card",
            "Includes priority support · Cancel anytime",
          ],
          cta: "Add Cloud Turbo — $6.99/mo",
        },
      ],
    },
    faq: {
      eyebrow: "Frequently Asked Questions",
      title: "Clear answers before you install",
      items: [
        {
          q: "Does LocalSwiftWhisper work completely offline without internet?",
          a: "Yes. Both Faster-Whisper speech recognition and optional Qwen 2.5 local formatting/translation run directly on your Windows CPU or NVIDIA GPU. Your voice and text stay inside your PC.",
        },
        {
          q: "Why is this better than Wispr Flow for Windows users?",
          a: "Wispr Flow charges ~$15 every month forever and requires uploading every recording to external servers. LocalSwiftWhisper gives you permanent offline ownership for a $29 one-time payment on 2 PCs, plus native 36-language forced translation right inside any textbox.",
        },
        {
          q: "Do I need to configure Groq or OpenAI API keys?",
          a: "No. Everything works out of the box locally with zero API keys. And if you want ultra-fast cloud speeds on a lightweight laptop, the optional $6.99/mo Cloud Turbo plan works with zero key setup (or you can optionally plug your own key under Advanced).",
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
          q: "What are the Windows hardware requirements?",
          a: "Windows 10 or Windows 11 (64-bit). Installs without Administrator rights in %LOCALAPPDATA%. Works smoothly on modern CPUs (Small int8 model) and screams at sub-second speeds on any NVIDIA GPU with CUDA.",
        },
        {
          q: "Can I export my dictionary and history?",
          a: "Yes. You can export and import your personal dictionary in both JSON and CSV formats, and export your dictation history to CSV with one click.",
        },
      ],
    },
    footer: {
      tagline: "Private, fast AI voice dictation & 36-language live translation for Windows.",
      colProduct: "Product & SEO Guides",
      colResources: "AI & Documentation",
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
      badge: "Windows 10 y 11 · 100% Offline Primero · Sin Mensualidad Obligatoria",
      titleLine1: "Dicta 3x más rápido en cualquier app.",
      titleLine2: "Sé dueño de tu herramienta para siempre.",
      subtitle:
        "Mantén Ctrl + Win en Gmail, WhatsApp, Slack, Word o VS Code. Habla natural —incluso mezclando idiomas— o fuerza traducción simultánea en vivo a 36 idiomas en ~0.3s. Funciona local en tu PC con un pago único de $29 USD.",
      ctaPrimary: "Licencia Permanente — $29",
      ctaSecondary: "Descargar Prueba Gratis (3 Días)",
      launchNote: "Precio de lanzamiento ($49 regular) · 2 PCs Windows · Garantía 14 días · Sin tarjeta para probar",
      trustItems: [
        "100% Offline Faster-Whisper",
        "Traducción en Vivo a 36 Idiomas",
        "Cero Keyloggers (UI Automation)",
        "Instalador Sin Admin (~98 MB)",
      ],
    },
    bento: {
      eyebrow: "Diseñado para velocidad real sin menús confusos",
      title: "Todo lo que de verdad necesitas para escribir con tu voz",
      subtitle:
        "Sin reglas complicadas ni suscripciones forzosas. Solo dictado instantáneo, diccionario inteligente y traducción directa donde tengas el cursor.",
      cards: [
        {
          title: "Whisper 100% Local + Aceleración GPU",
          desc: "Transcribe directo en memoria RAM usando tu GPU NVIDIA CUDA o CPU optimizada. Tus audios y textos nunca salen de tu PC salvo que tú elijas modo nube.",
          tag: "Privacidad Total",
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
          title: "Diccionario Puro & Autoaprendizaje",
          desc: "Si corriges un nombre propio o correo tras dictar, se guarda automáticamente como vocabulario puro sin alterar palabras normales. Exportable en JSON y CSV.",
          tag: "Portabilidad JSON / CSV",
        },
        {
          title: "Pegado Instantáneo desde RAM + Insights",
          desc: "El texto aparece en pantalla antes de comprimir el audio Opus en segundo plano. Revisa tus palabras por minuto, racha y horas ahorradas.",
          tag: "~0.3s Velocidad Percibida",
        },
      ],
    },
    comparison: {
      eyebrow: "¿Por qué pagar $180 USD al año si puedes pagarlo una vez?",
      title: "LocalSwiftWhisper vs Wispr Flow y la competencia",
      subtitle:
        "Deja de alquilar tu teclado. Ahorra más de $330 USD en dos años mientras obtienes privacidad offline real y traducción forzada a 36 idiomas.",
      savingsBadge: "Ahorras $331 USD en 2 años frente a Wispr Flow",
      rows: [
        { label: "Costo Total a 2 Años", lsw: "$29 pago único", wispr: "~$360 ($15/mes)", superw: "$204 – $249.99", win: "$0 (básico)" },
        { label: "Modo 100% Offline (Sin Internet)", lsw: "Sí (Por defecto)", wispr: "No (Solo nube)", superw: "Sí", win: "Parcial" },
        { label: "Traducción Forzada 36 Idiomas", lsw: "Sí (En cualquier app)", wispr: "Solo Transform EN", superw: "Modos manuales", win: "No" },
        { label: "Mezcla Bilingüe Fiel (ES + EN)", lsw: "Sí + Guardián", wispr: "Sí", superw: "Parcial", win: "No" },
        { label: "Snippets de Voz en Frase", lsw: "Sí", wispr: "Sí", superw: "No", win: "No" },
        { label: "Diccionario Exportable (JSON/CSV)", lsw: "Sí", wispr: "No", superw: "No", win: "No" },
        { label: "Instalador Sin Permisos Admin", lsw: "Sí (1 .exe unificado)", wispr: "Sí", superw: "Estándar", win: "Integrado" },
      ],
    },
    pricing: {
      eyebrow: "Modelo Híbrido Transparente",
      title: "Paga una vez por el poder local. Agrega Nube solo si la quieres.",
      subtitle: "Sin renovaciones sorpresa ni obligación de configurar API Keys.",
      plans: [
        {
          id: "trial",
          name: "Prueba Gratis 3 Días",
          price: "$0",
          period: "3 días completos",
          desc: "Prueba Ctrl + Win en tu WhatsApp, Gmail o Word antes de gastar un centavo.",
          badge: "Sin Tarjeta",
          features: [
            "App completa para Windows 10/11 (~98 MB)",
            "Whisper offline + 36 idiomas + Traducción en vivo",
            "Snippets de voz y bloc de Notas rápidas",
            "Diccionario inteligente exportable en JSON/CSV",
          ],
          cta: "Descargar Prueba Gratis",
        },
        {
          id: "lifetime",
          name: "Licencia Local Permanente",
          price: "$29",
          originalPrice: "$49",
          period: "pago único USD",
          desc: "Úsala para siempre en 2 PCs Windows de forma 100% offline sin cuotas mensuales.",
          badge: "Más Popular · Oferta Lanzamiento",
          highlighted: true,
          features: [
            "Todo lo de la prueba — desbloqueado de por vida",
            "Válida para 2 computadores Windows",
            "IA Local 100% offline para redacción y traducción",
            "Aceleración automática GPU NVIDIA + updates v2.x",
            "Garantía total de devolución de 14 días",
          ],
          cta: "Comprar Para Siempre — $29",
        },
        {
          id: "cloud",
          name: "Extra Cloud Turbo",
          price: "$6.99",
          period: "/ mes USD (o $59/año)",
          desc: "Opcional: velocidad extrema en la nube y traducción con IA superior en portátiles sin GPU.",
          badge: "Complemento Opcional",
          features: [
            "Cero API Keys: funciona conectado al instante",
            "Transcripción y traducción forzada en ~0.28s",
            "Ideal para notebooks livianos sin tarjeta de video",
            "Soporte prioritario · Cancela cuando quieras",
          ],
          cta: "Activar Cloud Turbo — $6.99/mes",
        },
      ],
    },
    faq: {
      eyebrow: "Preguntas Frecuentes",
      title: "Todo claro antes de descargar",
      items: [
        {
          q: "¿Funciona 100% offline sin internet?",
          a: "Sí. Tanto el reconocimiento de voz (Faster-Whisper) como el modelo local opcional de redacción y traducción corren directamente en tu PC. Ningún audio sale de tu equipo en modo local.",
        },
        {
          q: "¿En qué supera a Wispr Flow?",
          a: "Wispr Flow cobra ~$15 USD todos los meses y sube todas tus grabaciones a la nube. LocalSwiftWhisper es tuyo para siempre con un pago único de $29 USD en 2 PCs, corre offline y además incluye traducción forzada a 36 idiomas en vivo.",
        },
        {
          q: "¿Necesito conseguir API Keys de Groq u OpenAI para usarlo?",
          a: "Para nada. Viene listo para funcionar 100% local sin claves. Si quieres máxima velocidad en nube en un portátil sencillo, puedes añadir el plan opcional Cloud Turbo ($6.99/mes) listo para usar, o conectar tu propia clave en Opciones Avanzadas.",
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
          q: "¿Qué requisitos tiene en Windows?",
          a: "Windows 10 u 11 de 64 bits. Se instala sin pedir contraseña de administrador en tu carpeta de usuario, corre en CPU y vuela en cualquier PC con tarjeta gráfica NVIDIA CUDA.",
        },
        {
          q: "¿Puedo respaldar mi diccionario e historial?",
          a: "Sí, puedes exportar e importar tu diccionario completo en archivos JSON y CSV con 1 clic.",
        },
      ],
    },
    footer: {
      tagline: "Dictado por voz AI privado, offline y traductor en vivo en 36 idiomas para Windows.",
      colProduct: "Producto y Guías",
      colResources: "IAs y Documentación",
      rights: "Todos los derechos reservados.",
    },
  },
} as const;
