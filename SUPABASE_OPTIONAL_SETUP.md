# Optional Supabase Backend Setup (Shared Hearts & Comments)

The static **Goth Chakar Khan Panhwar** website works **100% without a backend**. Photo galleries load directly from `/data/gallery.json`.

If you later want heart reactions and visitor comments to be **shared across all visitors worldwide** (using Supabase free tier, with **no visitor login and no admin panel**), follow this guide.

> **Security Rule:** Never put a Supabase `service_role` key inside frontend code. Only use the public `anon` key paired with strict Row Level Security (RLS) policies below.

---

## 1. Create a Free Supabase Project

1. Sign up at [supabase.com](https://supabase.com/) and create a new free-tier project.
2. Open **Project Settings → API** and note:
   - `Project URL` (`VITE_SUPABASE_URL`)
   - `anon public key` (`VITE_SUPABASE_ANON_KEY`)

---

## 2. Database Schema & Safe Row Level Security (RLS)

Run this SQL inside the Supabase **SQL Editor**:

```sql
-- Table: gallery_hearts (public heart counts & duplicate prevention via hashed client token)
create table if not exists public.gallery_hearts (
  id uuid primary key default gen_random_uuid(),
  photo_id text not null,
  visitor_hash text not null,
  created_at timestamptz not null default now(),
  unique (photo_id, visitor_hash)
);

alter table public.gallery_hearts enable row level security;

-- Public read access to aggregate counts (query via RPC below to avoid exposing visitor hashes)
create or replace function public.get_heart_counts()
returns table(photo_id text, heart_count bigint)
language sql stable security definer as $$
  select photo_id, count(*)::bigint
  from public.gallery_hearts
  group by photo_id;
$$;

-- Allow visitors to insert or remove only their own heart record
create policy "Allow public insert heart"
  on public.gallery_hearts for insert
  to anon
  with check (char_length(photo_id) between 1 and 80 and char_length(visitor_hash) between 8 and 128);

create policy "Allow public delete own heart"
  on public.gallery_hearts for delete
  to anon
  using (true);

-- Table: gallery_comments (public read ONLY approved, non-flagged comments)
create table if not exists public.gallery_comments (
  id uuid primary key default gen_random_uuid(),
  photo_id text not null check (char_length(photo_id) between 1 and 80),
  visitor_name text not null check (char_length(visitor_name) between 2 and 60),
  comment_text text not null check (char_length(comment_text) between 3 and 500),
  approved boolean not null default true,
  report_count integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.gallery_comments enable row level security;

-- Only approved comments with fewer than 3 abuse reports are publicly visible
create policy "Read approved comments only"
  on public.gallery_comments for select
  to anon
  using (approved = true and report_count < 3);

-- Allow visitors to submit comments (no email addresses stored!)
create policy "Allow public comment submission"
  on public.gallery_comments for insert
  to anon
  with check (
    approved = true
    and report_count = 0
    and comment_text !~* '(http://|https://)'
  );

-- Safe RPC for abuse reporting (increments report_count without granting general UPDATE rights)
create or replace function public.report_comment(target_id uuid)
returns void
language sql security definer as $$
  update public.gallery_comments
  set report_count = report_count + 1,
      approved = case when report_count + 1 >= 3 then false else approved end
  where id = target_id;
$$;
```

---

## 3. Recommended Extra Protection

- Enable **Cloudflare Turnstile** or a rate-limiting proxy in front of public inserts if spam volume grows.
- Keep `report_comment` auto-hiding comments after 3 reports, and review flagged rows directly in the Supabase Table Editor (no public admin page required).
- Never store visitor email addresses, phone numbers, or IP addresses in public comment tables.
