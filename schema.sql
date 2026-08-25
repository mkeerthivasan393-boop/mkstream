-- MK Stream — Supabase schema
-- Run this in the Supabase SQL editor (Project > SQL Editor > New query).

create extension if not exists "pgcrypto";

-- ---------- Content ----------
create table if not exists series (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  native_title text,
  description text,
  category text not null,          -- anime | donghua | cartoon | series | serial
  subcategory text,                -- e.g. 2d-donghua, 3d-donghua, all-anime
  genres text[] default '{}',
  official_site text,
  format text,                     -- TV | Movie | OVA
  status text default 'Ongoing',   -- Ongoing | Finished
  rating numeric default 0,
  start_date date,
  end_date date,
  total_episodes int default 0,
  duration int,                    -- minutes
  season text,                     -- Winter | Spring | Summer | Fall
  country text,
  adult boolean default false,
  studios text[] default '{}',
  al_id text,
  mal_id text,
  thumbnail text,
  seasons text[] default '{}',
  trending boolean default false,
  scheduled_at timestamptz,
  created_at timestamptz default now()
);

create table if not exists episodes (
  id uuid primary key default gen_random_uuid(),
  series_id uuid references series(id) on delete cascade,
  ep_no int not null,
  title text,
  description text,
  thumbnail text,
  date date,
  duration int,
  languages text[] default '{"Sub"}',
  auto_skip_start text,
  auto_skip_end text,
  created_at timestamptz default now(),
  unique (series_id, ep_no)
);

create table if not exists episode_servers (
  id uuid primary key default gen_random_uuid(),
  episode_id uuid references episodes(id) on delete cascade,
  server_type text not null,       -- e.g. "Server A (VidHide)"
  label text,
  embed_or_url text not null,
  quality text,
  status text default 'active'     -- active | broken
);

create table if not exists episode_subtitles (
  id uuid primary key default gen_random_uuid(),
  episode_id uuid references episodes(id) on delete cascade,
  language text not null,
  file_url text,
  format text default 'srt'
);

create table if not exists episode_downloads (
  id uuid primary key default gen_random_uuid(),
  episode_id uuid references episodes(id) on delete cascade,
  quality text not null,
  size_mb int,
  file_url text
);

-- ---------- Users & progress ----------
create table if not exists watch_progress (
  user_id uuid references auth.users(id) on delete cascade,
  series_id uuid references series(id) on delete cascade,
  ep_no int not null,
  progress_pct numeric default 0,
  updated_at timestamptz default now(),
  primary key (user_id, series_id)
);

-- ---------- Site configuration ----------
create table if not exists site_settings (
  id int primary key default 1,
  ads_enabled boolean default true,
  autoplay_default boolean default true,
  auto_skip_default boolean default true,
  auto_seo boolean default true,
  lazy_loading boolean default true,
  donation_enabled boolean default true,
  donation_link text,
  qr_file_name text,
  telegram_bot_link text,
  telegram_auto_register boolean default true
);
insert into site_settings (id) values (1) on conflict (id) do nothing;

create table if not exists analytics_daily (
  date date primary key,
  users int default 0,
  watch_hours numeric default 0,
  ad_views int default 0
);

-- ---------- Row Level Security ----------
alter table series enable row level security;
alter table episodes enable row level security;
alter table episode_servers enable row level security;
alter table episode_subtitles enable row level security;
alter table episode_downloads enable row level security;
alter table watch_progress enable row level security;
alter table site_settings enable row level security;
alter table analytics_daily enable row level security;

-- Public (anon) read access to catalog data.
create policy "public read series" on series for select using (true);
create policy "public read episodes" on episodes for select using (true);
create policy "public read servers" on episode_servers for select using (true);
create policy "public read subtitles" on episode_subtitles for select using (true);
create policy "public read downloads" on episode_downloads for select using (true);
create policy "public read settings" on site_settings for select using (true);

-- Users can only see/update their own watch progress.
create policy "own progress read" on watch_progress for select using (auth.uid() = user_id);
create policy "own progress write" on watch_progress for insert with check (auth.uid() = user_id);
create policy "own progress update" on watch_progress for update using (auth.uid() = user_id);

-- Writes to content/settings/analytics should go through a service-role key
-- (e.g. a server-side admin API or Edge Function) rather than the public
-- anon key — do not add public write policies for those tables.
