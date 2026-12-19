# Goth Chakar Khan Panhwar (ڳوٺ چاڪر خان پنھور)

Official Village Information & Community Portal for **Goth Chakar Khan Panhwar**, District Badin, Sindh, Pakistan.

- **Live Website:** https://gothchakarkhanpanhwar.github.io/
- **Main Coordinates:** `24.491702, 69.061354`
- **Website Creator:** Shahnawaz Panhwer
- **Community:** Panhwar Community (~500–600 households, Sindhi native language)
- **Official WhatsApp:** [03003603306](https://wa.me/923003603306)
- **Official Facebook:** [Visit Page](https://www.facebook.com/share/1dD8h4VbMh/)

---

## Key Features

- **13 Complete Sections:** Home, Introduction, About Our Village, Community, History & Heritage (editable placeholders), Education (School), Healthcare (Hospital Building — Completed, Not Yet Operational), Mosque & Madrasa, Interactive Village Gallery, Google Maps, Development Needs, Website Creator & Family Heritage, and Contact Us.
- **Zero Login / Zero Admin Panel:** No authentication or password-protected dashboards anywhere.
- **Static JSON Photo Gallery:** Add/edit/remove photos by uploading to `public/assets/gallery/` and editing `public/data/gallery.json` directly on GitHub (see `ANDROID_PHOTO_UPLOAD_TUTORIAL.md`).
- **Heart Reactions & Comments:** Heart-only reactions and comments with validation, honeypot spam protection, and abuse reporting. Runs in honest **local browser demonstration mode** until optional Supabase tables are connected (see `SUPABASE_OPTIONAL_SETUP.md`).
- **English / Sindhi Layout Switcher:** Real LTR ↔ RTL direction switching with `Noto Naskh Arabic` Sindhi Unicode font support. No automatic translation is applied.
- **Google Maps Integration:** Shows exact coordinates for the main village (`24.491702, 69.061354`), hospital (`24.4903434, 69.0636893`), school (`24.4909463, 69.0633252`), and mosque (`24.4910742, 69.0632280`). Uses `@vis.gl/react-google-maps` when `VITE_GOOGLE_MAPS_API_KEY` is provided and cleanly falls back to a keyless Google Maps embed iframe on static GitHub Pages deployments.
- **SEO Ready:** Complete Open Graph tags, Twitter cards, Schema.org JSON-LD structured data, `favicon.svg`, `robots.txt`, and `sitemap.xml`.

---

## Project Structure

```text
├── public/
│   ├── assets/gallery/        # Village photo files (upload new photos here)
│   ├── data/gallery.json      # Gallery manifest (add captions & categories here)
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── Icons.tsx
│   │   ├── VillageGallery.tsx
│   │   └── VillageMap.tsx
│   ├── data/villageData.ts    # Single source of truth for verified facts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── ANDROID_PHOTO_UPLOAD_TUTORIAL.md
├── SUPABASE_OPTIONAL_SETUP.md
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Deploying to GitHub Pages (`gothchakarkhanpanhwar.github.io`)

### Option A — Deploy with GitHub Actions (Recommended)

1. Extract the ZIP archive and upload all files to your repository `gothchakarkhanpanhwar/gothchakarkhanpanhwar.github.io`.
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Create `.github/workflows/deploy.yml` (already included in this archive!). Every push to `main` automatically builds `dist/` and publishes to `https://gothchakarkhanpanhwar.github.io/`.

### Option B — Local Build

```bash
npm install
npm run build
```

The built static site is output in `dist/` with relative asset paths (`base: './'`) ready for static hosting.

---

## Optional Environment Variables

Copy `.env.example` to `.env` if you want to enable interactive Google Maps JS API markers locally or in CI:

```env
VITE_GOOGLE_MAPS_API_KEY="YOUR_RESTRICTED_BROWSER_KEY"
```

> **Note:** On Google Cloud Console, restrict any browser Maps API key to your HTTP referrer (`https://gothchakarkhanpanhwar.github.io/*`) and the **Maps JavaScript API**. Never commit secret server keys to a public repository. Without `VITE_GOOGLE_MAPS_API_KEY`, the site automatically renders an embedded Google Map with zero setup required.

---

Website Created & Managed by **Shahnawaz Panhwer**.
