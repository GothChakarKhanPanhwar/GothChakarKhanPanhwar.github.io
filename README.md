# Goth Chakar Khan Panhwar Website

**ڳوٺ چاڪر خان پنھور**

Official community information website for Goth Chakar Khan Panhwar, Sindh, Pakistan.

**Live site (after setup):** https://gothchakarkhanpanhwar.github.io/

---

## Folder Structure

```
goth-chakar-khan-panhwar/
├── index.html          ← Main page (all sections)
├── css/
│   └── style.css       ← Complete styles
├── js/
│   └── main.js         ← Language switcher, mobile menu, animations
├── assets/             ← (optional) place your own photos here
└── README.md           ← This file
```

## Features

- Fully responsive (phone, tablet, desktop)
- English / Sindhi language switcher with RTL support
- Google Maps embeds for village and mosque
- Working WhatsApp and Facebook buttons
- SEO-friendly metadata
- Static site — no backend, no paid services
- Ready for free hosting on GitHub Pages

## How to Upload to GitHub Pages (Free Hosting)

### Step 1: Create the repository

1. Go to [https://github.com](https://github.com) and sign in.
2. Click the **+** button (top right) → **New repository**.
3. Repository name **must** be exactly:  
   `GothChakarKhanPanhwar.github.io`  
   (This is required for the free username.github.io address.)
4. Set visibility to **Public**.
5. Do **not** add a README, .gitignore or license (we already have files).
6. Click **Create repository**.

### Step 2: Upload the website files

**Option A – Using the GitHub website (easiest)**

1. On the new empty repository page, click **uploading an existing file**.
2. Drag and drop **all** files and folders from this project:
   - `index.html`
   - `css` folder (with `style.css` inside)
   - `js` folder (with `main.js` inside)
   - `README.md` (optional)
3. Commit the files (message example: “Initial website upload”).

**Option B – Using Git (command line)**

```bash
git clone https://github.com/GothChakarKhanPanhwar/GothChakarKhanPanhwar.github.io.git
cd GothChakarKhanPanhwar.github.io
# Copy all files from this folder into the cloned folder
git add .
git commit -m "Initial website upload"
git push origin main
```

### Step 3: Enable GitHub Pages

1. In your repository go to **Settings** → **Pages**.
2. Under **Source**, select **Deploy from a branch**.
3. Branch: **main** (or **master**), folder: **/ (root)**.
4. Click **Save**.

After 1–2 minutes your site will be live at:

**https://gothchakarkhanpanhwar.github.io/**

---

## Replacing Photos

Gallery and hero images currently use free Unsplash placeholders.

To use your own photos:

1. Create an `assets` folder (already present).
2. Put your images inside (e.g. `assets/village1.jpg`).
3. In `index.html`, change the image `src` paths to point to your files, for example:

```html
<img src="assets/village1.jpg" alt="Village photo">
```

## Editing Content

- All English and Sindhi text is inside `index.html`.
- History and infrastructure sections contain clear placeholder notes so you can add verified local information later without redesigning the site.
- School location uses the village reference coordinates as supplied. You can update the map link when a separately verified school pin is available.

## Contact Links (already working)

- WhatsApp: https://wa.me/923003603306
- Facebook: https://www.facebook.com/share/1JGhwBKRFA/

## Creator Attribution

This website is created by Shahnawaz Panhwar, Maternal Grandson Of Late Patail Muhammad Uris Panhwar and Grandson of Late Patail Muhammad Juman Panhwar.

هي ويب سائيٽ شاهنواز پنھور ولد شفيع محمد پاران ٺاهي وئي آهي،
جيڪو پٽيل محمد جمن پنھور (ڳوٺ جو چڱو مڙس توڙي پڳدار)
جو پوٽو ۽ پٽيل محمد عُرس جو ڏوهٽو آهي۔۔

---

Built as a free static website for GitHub Pages.
