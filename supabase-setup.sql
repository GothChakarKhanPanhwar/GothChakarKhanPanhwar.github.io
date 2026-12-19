-- =====================================================
-- Goth Chakar Khan Panhwar — Supabase Database Setup
-- Run this entire script in Supabase SQL Editor
-- =====================================================

-- 1. Photos table
CREATE TABLE IF NOT EXISTS photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL,
  image_url TEXT NOT NULL,
  storage_path TEXT,
  published BOOLEAN DEFAULT true,
  hearts INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Comments table
CREATE TABLE IF NOT EXISTS comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  photo_id UUID REFERENCES photos(id) ON DELETE CASCADE,
  visitor_name TEXT NOT NULL,
  comment_text TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  is_approved BOOLEAN DEFAULT true,
  is_reported BOOLEAN DEFAULT false
);

-- 3. Optional reactions log (for better anti-spam later)
CREATE TABLE IF NOT EXISTS reactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  photo_id UUID REFERENCES photos(id) ON DELETE CASCADE,
  visitor_id TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(photo_id, visitor_id)
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_photos_published ON photos(published);
CREATE INDEX IF NOT EXISTS idx_photos_category ON photos(category);
CREATE INDEX IF NOT EXISTS idx_comments_photo ON comments(photo_id);

-- =====================================================
-- ROW LEVEL SECURITY
-- =====================================================

ALTER TABLE photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE reactions ENABLE ROW LEVEL SECURITY;

-- Photos: Anyone can read published photos
CREATE POLICY "Public can view published photos"
  ON photos FOR SELECT
  USING (published = true);

-- Photos: Authenticated users (admins) can do everything
CREATE POLICY "Admins full access to photos"
  ON photos FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Comments: Anyone can read approved comments
CREATE POLICY "Public can view approved comments"
  ON comments FOR SELECT
  USING (is_approved = true);

-- Comments: Anyone can insert (visitors)
CREATE POLICY "Anyone can post comments"
  ON comments FOR INSERT
  WITH CHECK (true);

-- Comments: Authenticated can delete / moderate
CREATE POLICY "Admins can manage comments"
  ON comments FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Reactions: public insert/select
CREATE POLICY "Anyone can react"
  ON reactions FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can view reactions"
  ON reactions FOR SELECT
  USING (true);

-- =====================================================
-- STORAGE BUCKET POLICIES
-- (Create the bucket 'village-photos' as Public first)
-- =====================================================

-- Allow public read
-- In Storage → village-photos → Policies → New Policy:

-- Policy name: Public read access
-- Allowed operation: SELECT
-- Target roles: public
-- Policy definition: true

-- Policy name: Authenticated upload
-- Allowed operation: INSERT
-- Target roles: authenticated
-- Policy definition: true

-- Policy name: Authenticated delete
-- Allowed operation: DELETE
-- Target roles: authenticated
-- Policy definition: true

-- You can also run these if the storage schema allows:
-- INSERT INTO storage.buckets (id, name, public) VALUES ('village-photos', 'village-photos', true)
-- ON CONFLICT DO NOTHING;

-- =====================================================
-- DONE
-- After running this:
-- 1. Create Storage bucket named "village-photos" (Public)
-- 2. Create an Auth user for admin login
-- 3. Put Project URL + anon key into js/config.js
-- =====================================================
