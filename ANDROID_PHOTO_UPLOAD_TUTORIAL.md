# Beginner-Friendly Android Photo Upload Tutorial

How to add, edit, and delete photographs on **Goth Chakar Khan Panhwar** (`https://gothchakarkhanpanhwar.github.io/`) using the **GitHub mobile app** or **Android Chrome browser** — **no login panel on the website and no HTML/CSS editing required**.

> **Important:** Uploading photos through GitHub saves and commits changes to your repository. New photos appear on the live website once GitHub Pages finishes publishing your commit (usually 1–2 minutes).

---

## 1. Open the GitHub Repository

1. Open the **GitHub** mobile app (or visit `https://github.com` in Chrome on your Android phone).
2. Sign in to your GitHub account.
3. Open your repository: **`gothchakarkhanpanhwar/gothchakarkhanpanhwar.github.io`**.

## 2. Access the Gallery Folder

1. Tap **`public`**.
2. Tap **`assets`**.
3. Tap **`gallery`**.

You will see existing photo files such as `village-001.jpg`, `hospital-001.jpg`, `school-001.jpg`, and `mosque-001.jpg`.

## 3. Upload Photographs Using Android

1. Inside `public/assets/gallery`, tap the **`+`** button or **`Add file → Upload files`** (if using Chrome, tap the three-dot menu and enable **Desktop site** if the upload button is hidden).
2. Tap **Choose your files** and select a photo from your Android Gallery.
3. Use a simple, lowercase filename with **no spaces**, for example:
   - `village-002.jpg`
   - `school-event-01.jpg`
   - `mosque-evening.jpg`
4. Scroll down to **Commit changes**, write a short message like `Add village view photo`, and tap **Commit changes**.

## 4. Add Photograph Information to `gallery.json`

1. Go back to the repository home page.
2. Open **`public` → `data` → `gallery.json`**.
3. Tap the **Edit (pencil icon)** in the top right.
4. Copy the example block below and paste it just before the closing `]` (remember to add a comma `,` after the previous entry’s `}`):

```json
  {
    "id": "village-002",
    "image": "assets/gallery/village-002.jpg",
    "title": "Evening View Near Main Lane",
    "description": "A peaceful evening view in Goth Chakar Khan Panhwar.",
    "category": "Village Views",
    "date": "2026-12-19"
  }
```

## 5. Select a Category

Use one of these exact category names so the filter buttons work properly:

- `Village Views`
- `Village Buildings`
- `Village Hospital`
- `School`
- `Mosque`
- `Community Life`
- `Cultural Activities`
- `Village Events`
- `Daily Life`
- `Nature and Landscapes`

## 6. Commit Changes

1. Scroll down to **Commit changes**.
2. Enter a short note like `Update gallery.json with village-002`.
3. Keep **Commit directly to the `main` branch** selected.
4. Tap **Commit changes**.

## 7. Publish Updated Photographs

- GitHub Pages automatically rebuilds and publishes the site after each commit (typically within **1–2 minutes**).
- Refresh `https://gothchakarkhanpanhwar.github.io/#gallery` (clear browser cache or pull down to refresh) to see your new photograph.

## 8. Delete a Photograph

1. Open `public/data/gallery.json`, tap the **Edit (pencil icon)**, remove that photo’s `{ ... }` block (and any extra trailing comma), and tap **Commit changes**.
2. Open `public/assets/gallery`, tap the image file you want to delete, tap the **three dots (`⋮`) → Delete file**, and tap **Commit changes**.

## 9. Edit Captions or Titles

1. Open `public/data/gallery.json`.
2. Tap the **Edit (pencil icon)**.
3. Change only the text inside `"title": "..."`, `"description": "..."`, or `"category": "..."` — keep all quotation marks `" "` intact.
4. Tap **Commit changes**.

## 10. Troubleshooting Missing Photographs

- **Filename mismatch:** Make sure `assets/gallery/village-002.jpg` matches the uploaded file name **exactly** (including uppercase/lowercase `.jpg` vs `.JPG`).
- **JSON syntax error:** Paste your `gallery.json` content into a JSON checker if photos stop updating. Common mistakes: missing comma `,` between `{ ... }` entries, extra comma after the last entry, or missing quotation marks.
- **Browser cache:** Wait 2 minutes after committing, then hard-refresh or open in an Incognito tab.
- **Large photo size:** Resize very large camera photos (over 3 MB) to ~1200–1600 px wide before uploading so the website loads quickly on slower rural internet connections.
