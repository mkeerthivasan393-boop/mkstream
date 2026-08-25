# MK Stream

A gold/black anime & donghua streaming template — React + Vite + Tailwind, ready for Supabase and Netlify.

## What's included

- **Public site**: home page (Popular slideshow, Trending, Newest Releases, Continue Watching, Completed Series), category/subcategory browsing with a language-filter fallback, live search with dropdown results, and a full watch page (custom video player, episode list with pagination, download/subtitle modals, series detail card, seasons, related content).
- **Admin dashboard**: separate secure login (ID/email + password + 2FA code), Add New content form (category/subcategory, servers with add/remove/active-broken, thumbnail upload, scheduling), Manage Content (edit/delete), Settings (ad toggle, player defaults), Analytics, Telegram Bot, Donation.
- **Theme**: black background with a gold circuit-line pattern, gold header and accents, matching the supplied screenshots.
- `supabase/schema.sql` — full database schema + row-level security policies.
- Works with **sample data out of the box** — you can preview every page before connecting Supabase.

## 1. Run it locally

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

## 2. Connect Supabase

1. Create a project at [supabase.com](https://supabase.com).
2. In the SQL Editor, run `supabase/schema.sql`.
3. Copy `.env.example` to `.env` and fill in your project URL and anon key:
   ```
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```
4. Restart `npm run dev`. The app automatically switches from sample data to live Supabase data once these are set (`src/lib/supabaseClient.js`).
5. Add real content from **Admin → Add New** (`/admin/login`, any password + a 6-digit code in this demo — wire real password/TOTP checks before going live, see the comment in `src/pages/admin/AdminLogin.jsx`).

## 3. Publish on GitHub Pages first

This project includes `.github/workflows/deploy.yml`, which builds and
publishes the site automatically every time you push to `main` — no
terminal or `git` command line needed, everything below happens in the
GitHub website/app.

1. **Create the repo.** On github.com (or the GitHub mobile app), tap
   **+ → New repository**, name it (e.g. `mkstream`), keep it Public or
   Private, and create it **without** a README (this project already has
   one).
2. **Upload the project.** Unzip `mkstream.zip` on your device first —
   GitHub's uploader needs the individual files/folders, not a `.zip`.
   Open the new repo → **Add file → Upload files**, then drag in (or pick)
   everything *inside* the unzipped `mkstream` folder, including the hidden
   `.github` folder (make sure your file browser shows hidden files, or
   upload it separately — see note below). Commit directly to `main`.
3. **Turn on Pages.** In the repo, go to **Settings → Pages**. Under
   "Build and deployment", set **Source** to **GitHub Actions**. That's it —
   no branch/folder picking needed, the workflow handles the build.
4. **(Optional) Add Supabase secrets.** If you've already connected
   Supabase, go to **Settings → Secrets and variables → Actions → New
   repository secret** and add `VITE_SUPABASE_URL` and
   `VITE_SUPABASE_ANON_KEY`. Skip this for now and the site just runs on
   sample data — you can add these and re-run the workflow later.
5. **Watch it deploy.** Go to the **Actions** tab — you'll see "Deploy to
   GitHub Pages" running. When it finishes (green check), go back to
   **Settings → Pages** to get your live URL:
   `https://<your-username>.github.io/<repo-name>/`.
6. Any future change: upload/edit files in the repo (or push from a
   computer later) → the workflow re-runs automatically → site updates.

> **Note on the hidden `.github` folder:** some phone file browsers hide
> dot-folders by default. If it doesn't appear when you select "upload
> files" from the unzipped folder, enable "show hidden files" in your
> file manager, or upload `.github/workflows/deploy.yml` separately
> afterward using **Add file → Create new file** and typing that exact
> path as the filename.

## 4. Switch to Netlify later

Whenever you're ready to move to Netlify instead (or in addition):

1. In Netlify: **Add new site → Import an existing project → GitHub**,
   pick the same repo.
2. Build command: `npm run build`, publish directory: `dist` (already set
   in `netlify.toml` — Netlify detects this automatically).
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` under **Site
   settings → Environment variables**.
4. Deploy. Netlify serves from the domain root, so you don't need the
   `VITE_BASE_PATH` variable the GitHub Pages workflow uses — leave it
   unset and Netlify builds work automatically.
5. You can keep the GitHub Pages deployment running side by side, or
   disable it later in **Settings → Pages → Source → None**.

## Project structure

```
src/
  components/   Header, MobileMenu, SearchBar, CategoryTabs, ContentGrid,
                VideoPlayer, EpisodeList, DownloadModal, AuthModal, ...
  pages/        Home, CategoryPage, SearchResultsPage, WatchPage
  pages/admin/  AdminLogin, AdminDashboard, AddNew, ManageContent,
                Settings, Analytics, TelegramBot, Donation
  context/      AuthContext (viewer auth + separate admin session)
  lib/          supabaseClient, api (Supabase-first, mock-data fallback), mockData
supabase/
  schema.sql    Tables + RLS policies for series, episodes, servers,
                subtitles, downloads, watch progress, settings, analytics
```

## Notes on real video/ad servers

- `WatchPage.jsx` currently plays a sample video and `DownloadModal.jsx` downloads a placeholder file — swap in your real embed URLs / CDN links once servers are added via the admin panel (they're already stored per-episode in `episode_servers`, `episode_subtitles`, `episode_downloads`).
- `BannerAd.jsx` is a labeled placeholder slot at every position called out in the spec (below header, above Popular list, watch-page mid, page bottom) — drop your ad network's script/tag in there and toggle it from **Admin → Settings**.
- The admin 2FA check is a demo stand-in (accepts any 6-digit code). For production, verify TOTP codes server-side (e.g. a Supabase Edge Function with a stored secret) before trusting `adminSignIn`.

## Fixes in this update

- **Admin login was unreachable.** The header now shows a compact "admin
  login" badge (with a key icon) at every screen size, not just on wider
  screens — you no longer need to open the hamburger menu on mobile to
  find it.
- **Admin routes 404'd on GitHub Pages.** GitHub Pages is a static host with
  no server-side rewrites, so a direct link to `/admin/login` (or a page
  refresh on any inner route) returned a real 404 instead of loading the
  app. Added `public/404.html` plus a matching restore script in
  `index.html` — the standard GitHub-Pages SPA redirect trick. Netlify
  already handled this via `netlify.toml` and is unaffected.
- **Circuit background redesigned.** Replaced the small all-over repeating
  grid tile with one continuous circuit "trunk" that runs down the left
  edge of the page with branches breaking off to the right — it now tiles
  vertically only, so it reads as a single unbroken structure starting
  from one side rather than busy wallpaper (`public/circuit.svg`,
  `src/styles/index.css`).
