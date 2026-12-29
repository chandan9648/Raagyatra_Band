# Team Raagyatra Website Starter

A cinematic Next.js + TypeScript starter for Team Raagyatra's music-band portfolio and promotion website.

## Included
- Responsive dark/cinematic brand direction
- Home, About, Artists, Performances, Media, Gallery, Achievements and Contact pages
- WhatsApp booking CTA helper
- Firebase client initialization scaffold
- Firestore and Storage security rules starter
- Admin login/dashboard UI placeholders
- SEO metadata and Next.js app structure

## 1. Requirements
- Node.js 20.9+ (Node 22 LTS recommended)
- npm
- Firebase project (for Firebase-backed features)

## 2. Install and run
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open http://localhost:3000.

On Windows PowerShell:
```powershell
Copy-Item .env.example .env.local
```

## 3. Configure WhatsApp
Set `NEXT_PUBLIC_WHATSAPP_NUMBER` in `.env.local` to the official number with country code and digits only, e.g. `91XXXXXXXXXX`. Replace the placeholder with the band's real number.

## 4. Configure Firebase
Create a Firebase project and register a Web App. Copy the Web App config into `.env.local`:
- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`

The Firebase client is initialized in `src/lib/firebase/client.ts`.

## 5. Important production work still required
This ZIP is a functional UI/project starter, not a finished production CMS. Before launch:
1. Implement Firebase Auth sign-in and server-side admin authorization.
2. Set admin custom claims using a trusted server/Admin SDK process.
3. Implement Firestore CRUD for artists, performances, gallery, videos, achievements and settings.
4. Implement secure Storage uploads and validate file types/sizes.
5. Replace all sample names, copy, contact details and placeholder artist cards.
6. Add real, licensed team photographs and performance videos.
7. Test Firestore/Storage rules using Firebase Emulator Suite.
8. Add privacy policy, accessibility checks, analytics consent where applicable and production SEO.
9. Configure hosting, domain and environment variables.

Do not put Firebase service-account private keys in `NEXT_PUBLIC_*` variables or commit `.env.local`.

## 6. Suggested content to provide
- Official logo
- Team group photo
- Member names, roles and biographies
- Performance photos/videos
- Brand story and music genres
- Official WhatsApp number, email and social links
- Domain name

## 7. Build
```bash
npm run build
```

## Design direction
Deep black `#101014`, charcoal `#1C1C25`, warm gold `#E9A23B`, ivory `#F4EDE1`.
