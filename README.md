# Raag Yatra Website

A cinematic, responsive website for Raag Yatra, built with Next.js, React, TypeScript, Tailwind CSS, Lucide React, Framer Motion, GSAP, and Lenis.

## Setup

```bash
npm install
Copy-Item .env.example .env.local
npm run dev
```

Set `NEXT_PUBLIC_WHATSAPP_NUMBER` in `.env.local` to the band's official number, including country code and digits only. Booking buttons open WhatsApp with a prefilled event inquiry; the visitor sends it from WhatsApp.

Set `NEXT_PUBLIC_SITE_URL` to the deployed site origin for canonical metadata and sitemap URLs.

## Notes

- Website content is currently static in the app source.
- The admin routes redirect to the homepage and no CMS or data storage is configured.
- Artist and performance details should be added only after the band provides verified information.
- Public images and visual assets are under `public/` or referenced in the site styles.

## Commands

```bash
npm run dev
npm run lint
npx tsc --noEmit
npm run build
```
