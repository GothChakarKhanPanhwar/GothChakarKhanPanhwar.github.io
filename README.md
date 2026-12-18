# Goth Chakar Khan Panhwar Website

**ڳوٺ چاڪر خان پنھور**

Premium community portal for Goth Chakar Khan Panhwar, Sindh, Pakistan.

**Live site:** https://gothchakarkhanpanhwar.github.io/  
**Repository:** https://github.com/GothChakarKhanPanhwar/GothChakarKhanPanhwar.github.io

---

## Project Structure

```
Goth-Chakar-Khan-Panhwar-Website/
├── index.html          ← Main page (all sections)
├── style.css           ← Complete premium styles
├── script.js           ← Language switcher, mobile menu, animations
├── favicon.svg
├── robots.txt
├── sitemap.xml
├── README.md
└── assets/
    ├── images/         ← Place your own village photos here
    ├── icons/
    └── patterns/
        └── sindhi-pattern.svg
```

---

## Features

- Premium emerald green + gold + cream design
- Full English / Sindhi bilingual support with RTL
- Interactive Google Maps (village + mosque)
- Working WhatsApp and Facebook buttons
- Gallery, school, mosque, culture, development sections
- SEO metadata, sitemap, robots.txt
- Fully responsive and static (GitHub Pages ready)

---

## How to Upload to Your Existing GitHub Repository

Your repository is already:
https://github.com/GothChakarKhanPanhwar/GothChakarKhanPanhwar.github.io

### Method 1 — GitHub Website (easiest)

1. Open the repository on GitHub.
2. Delete the old files if they exist (`index.html`, any old `css` or `js` folders).
3. Click **Add file → Upload files**.
4. Drag and drop **everything** from inside the `Goth-Chakar-Khan-Panhwar-Website` folder:
   - `index.html`
   - `style.css`
   - `script.js`
   - `favicon.svg`
   - `robots.txt`
   - `sitemap.xml`
   - `README.md`
   - the entire `assets` folder
5. Commit the changes (message example: “Premium village website update”).
6. Wait 1–2 minutes, then visit:
   https://gothchakarkhanpanhwar.github.io/

### Method 2 — Git command line

```bash
git clone https://github.com/GothChakarKhanPanhwar/GothChakarKhanPanhwar.github.io.git
cd GothChakarKhanPanhwar.github.io
# Delete old content, then copy all files from this project into the folder
git add .
git commit -m "Premium village website"
git push origin main
```

---

## Replacing Gallery Photos

1. Put your real village photos into `assets/images/` (e.g. `village-1.jpg`).
2. In `index.html`, find the gallery section and change the `src` of each `<img>` to:

```html
<img src="assets/images/village-1.jpg" alt="Description" loading="lazy">
```

---

## Language Switcher

- Toggle works with **EN** / **سنڌي** buttons.
- Preference is saved in the browser (localStorage).
- Sindhi uses right-to-left layout automatically.

---

## Creator Attribution

هي ويب سائيٽ شاهنواز پنھور ولد شفيع محمد پاران ٺاهي وئي آهي،
جيڪو پٽيل محمد جمن پنھور (ڳوٺ جو چڱو مڙس توڙي پڳدار)
جو پوٽو ۽ پٽيل محمد عُرس جو ڏوهٽو آهي۔۔

This website is created by Shahnawaz Panhwar, Maternal Grandson of Late Patail Muhammad Uris Panhwar and Grandson of Late Patail Muhammad Juman Panhwar.

---

Static website · Free hosting on GitHub Pages · No backend required.
