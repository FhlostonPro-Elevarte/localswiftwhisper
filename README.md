# LocalSwiftWhisper

Sitio web comercial oficial para **LocalSwiftWhisper** (`https://localswiftwhisper.com`), construido con **Next.js 16**, **React 19** y **Tailwind CSS v4**.

## Características incluidas

- **Landing Pages EN/ES:** `/` (Inglés) y `/es` (Español) con etiquetas `hreflang` y demo interactiva (traducción forzada en vivo, code-switching y snippets).
- **Páginas SEO de cola larga:**
  - `/vs/wispr-flow`
  - `/features/offline-whisper-dictation-windows`
  - `/features/live-voice-translator-windows`
- **SEO Técnico y Descubrimiento IA (GEO):**
  - `public/llms.txt`, `public/llms-full.txt` y `public/localswiftwhisper.md`
  - `robots.txt` (`src/app/robots.ts`) y `sitemap.xml` (`src/app/sitemap.ts`)
  - Datos estructurados JSON-LD (`Organization`, `SoftwareApplication`, `FAQPage`)

## Desarrollo local

```bash
npm install
npm run dev
```

Para compilar y previsualizar en producción:

```bash
npm run build
npm run start
```

## Variables de entorno

Copia `.env.example` a `.env.local` (o configúralas en Vercel):

- `NEXT_PUBLIC_SITE_URL` — URL pública del sitio (`https://localswiftwhisper.com`)
- `NEXT_PUBLIC_DOWNLOAD_URL` — Enlace al instalador de Windows (`LocalSwiftWhisper_Setup_2.0.0.exe` en GitHub Releases)
- `NEXT_PUBLIC_CHECKOUT_LIFETIME_URL` — URL de checkout para licencia permanente (\$29 lanzamiento)
- `NEXT_PUBLIC_CHECKOUT_CLOUD_URL` — URL de checkout para suscripción Cloud Turbo (\$6.99/mes)
- `NEXT_PUBLIC_SUPPORT_EMAIL` — Correo de soporte (`support@localswiftwhisper.com`)

## Despliegue en Vercel

Este repositorio contiene el proyecto Next.js directamente en la raíz, por lo que al importar `FhlostonPro-Elevarte/localswiftwhisper` en **Vercel**, deja el **Root Directory** vacío y haz clic en **Deploy**.
