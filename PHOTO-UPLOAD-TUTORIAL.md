# How to Upload Village Photographs  
## Beginner-Friendly Guide for Shahnawaz Panhwar

This guide explains how to add new photos to the Village Gallery without writing any code.

---

## Before You Start

You need:
1. A free Supabase account (already set up following the README)
2. Your admin email and password
3. Photos on your phone or computer

---

## Method 1 — Upload from Android Phone (Recommended)

1. Open the **Chrome** browser on your phone.
2. Go to:  
   **https://gothchakarkhanpanhwar.github.io/admin/**
3. Enter your admin **email** and **password**.
4. Tap **Sign In**.
5. On the left side you will see **Upload Photograph**.
6. Tap the file box → choose **Gallery** or **Camera**.
7. Select or take a photo.
8. Type a short **Title** (example: “School Morning Assembly”).
9. (Optional) Write a short description.
10. Choose the correct **Category** from the list.
11. Make sure **Publish immediately** is checked.
12. Tap **Upload Photo**.
13. Wait a few seconds. You will see “Photo uploaded successfully!”
14. Open the main website and go to the Gallery. Your new photo should appear.

You can do this any time, from anywhere, using only your phone.

---

## Method 2 — Upload from Computer

1. Open any browser (Chrome, Edge, Firefox).
2. Go to:  
   **https://gothchakarkhanpanhwar.github.io/admin/**
3. Log in with your admin email and password.
4. Click **Choose File** and select a photo from your computer.
5. Fill Title, Description and Category.
6. Click **Upload Photo**.
7. The photo is now live on the Gallery.

---

## How to Edit or Delete a Photo

1. Log in to the Admin Dashboard.
2. Scroll down to **Manage Photographs**.
3. Find the photo you want to change.
4. Click **Unpublish** if you want to hide it temporarily.
5. Click **Delete** if you want to remove it forever (this also deletes the image file).

---

## How to See Heart Counts

In the Admin Dashboard, every photo shows the current number of ❤️ hearts next to it.

---

## Managing Comments (Future)

When the comment system is fully active:
- Comments appear under each photo on the public Gallery.
- In the Admin area you will be able to delete inappropriate comments.

---

## Tips for Good Photos

- Take photos in good daylight.
- Keep the phone steady.
- Prefer landscape (horizontal) photos for village views.
- Add a clear, short title in English (or Sindhi if you prefer).
- Choose the most accurate category.

---

## If Something Goes Wrong

- “Supabase is not configured” → Check that you edited `js/config.js` correctly and pushed it to GitHub.
- Login fails → Make sure you created the user in Supabase → Authentication → Users.
- Upload fails → Check that the Storage bucket is named exactly `village-photos` and is set to Public.
- Photo not appearing → Make sure “Publish immediately” was checked, then refresh the Gallery page.

---

**You never need to edit HTML or JavaScript to add new photographs.**

Just log in → upload → done.

Created for the community of Goth Chakar Khan Panhwar.
