# Goth Chakar Khan Panhwar — Official Village Website

**Website:** https://gothchakarkhanpanhwar.github.io/

**Village:** Goth Chakar Khan Panhwar, District Badin, Sindh, Pakistan  
**Community:** Panhwar  
**Created by:** Shahnawaz Panhwar

---

## Features

- Premium modern design (green, white, gold theme)
- Fully responsive (mobile-first)
- English / Sindhi layout direction switcher (RTL support — no auto-translation)
- Interactive Village Photo Gallery
  - Heart reactions (❤️ only)
  - Comments (when Supabase configured)
  - Lightbox with next/prev
  - Category filters
- Secure Admin Dashboard for uploading photos from computer or phone
- Google Maps integration
- SEO optimized
- Fast loading for rural connections

---

## Quick Start — Deploy to GitHub Pages

1. Create a GitHub account (if you don’t have one).
2. Create a **new repository** named exactly:  
   `gothchakarkhanpanhwar.github.io`
3. Upload **all files** from this folder into the repository (keep the folder structure).
4. Go to **Settings → Pages**.
5. Under “Source”, select **Deploy from a branch** → Branch: `main` → Folder: `/ (root)`.
6. Save. After 1–2 minutes your site will be live at:  
   **https://gothchakarkhanpanhwar.github.io/**

---

## Enable Gallery, Hearts, Comments & Admin Upload (Supabase)

The website works without Supabase (demo photos are shown).  
To enable real photo uploads, hearts and comments:

### 1. Create a free Supabase project
- Go to https://supabase.com → Sign up / Log in
- Click **New Project**
- Choose a name (e.g. `goth-chakar-khan-panhwar`)
- Set a strong database password and save it
- Wait for the project to be ready

### 2. Get your API keys
- In the Supabase dashboard go to **Project Settings → API**
- Copy:
  - **Project URL**
  - **anon public** key  
  (Never share or put the `service_role` key in the website code)

### 3. Paste keys into the website
- Open the file `js/config.js`
- Replace:
  ```js
  const SUPABASE_URL = 'YOUR_SUPABASE_PROJECT_URL';
  const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';
  ```
  with your real values.

### 4. Create the database tables
- In Supabase go to **SQL Editor → New query**
- Paste the entire contents of `supabase-setup.sql` and click **Run**

### 5. Create Storage bucket
- Go to **Storage → New bucket**
- Name: `village-photos`
- Make it **Public**
- Create the bucket
- Go to **Policies** for the bucket and add policies (the SQL file includes recommended policies)

### 6. Create an Admin user
- Go to **Authentication → Users → Add user**
- Enter an email and password (this will be your admin login)
- Confirm the user

### 7. Update the website on GitHub
- Commit and push the updated `js/config.js`
- Wait a minute and refresh your live site

---

## How to Upload Photos (Admin)

### From Computer
1. Open https://gothchakarkhanpanhwar.github.io/admin/
2. Log in with the email/password you created in Supabase
3. Choose a photo, add title, description, category
4. Click **Upload Photo**
5. The photo appears on the public Gallery immediately (if “Publish” was checked)

### From Android Phone
1. Open Chrome or any browser on your phone
2. Go to https://gothchakarkhanpanhwar.github.io/admin/
3. Log in
4. Tap the file picker → choose photo from Gallery or Camera
5. Fill the form and upload

You do **not** need to edit any code to add new photos.

---

## Alternative (No Supabase) — Static Content File Method

If you prefer not to use Supabase:

1. Put your photos inside a folder (e.g. `assets/gallery/`)
2. Edit `js/gallery.js` and update the `DEMO_PHOTOS` array with your photo URLs, titles and categories
3. Commit and push to GitHub

This method requires a small code edit for every new photo.

---

## File Structure

```
/
├── index.html              # Main website
├── admin/
│   └── index.html          # Admin dashboard
├── css/
│   └── styles.css
├── js/
│   ├── config.js           # ← Put Supabase keys here
│   ├── main.js
│   ├── gallery.js
│   └── admin.js
├── assets/                 # Images, favicon, etc.
├── supabase-setup.sql      # Database schema & policies
├── robots.txt
├── sitemap.xml
└── README.md
```

---

## Language Switcher Note

The EN / سنڌي button only changes layout direction (LTR ↔ RTL) and font.  
It does **not** automatically translate any text.  
Add Sindhi text yourself when you want it displayed.

---

## Security Notes

- Only the public `anon` key is used in the frontend
- Database Row Level Security (RLS) policies protect data
- Only authenticated admins can upload / delete photos
- Visitors can only add hearts and comments
- Never commit the `service_role` key

---

## Support & Customization

This website was built specifically for Goth Chakar Khan Panhwar by Shahnawaz Panhwar.

For technical questions about deployment or Supabase setup, refer to:
- https://supabase.com/docs
- https://docs.github.com/en/pages

---

**Website Created & Managed by Shahnawaz Panhwar**  
Grandson of (Late) Patail Muhammad Juman  
Maternal Grandson of (Late) Patail Muhammad Uris Panhwar
