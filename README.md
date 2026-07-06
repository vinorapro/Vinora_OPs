# Vinora Ops

Private two-user ops app for Vijval and Varun: shared deadline tracker, finance ledger, and journal.

## Stack

React + Vite + Tailwind, Supabase (Postgres + Auth + Storage), installable PWA.

## 1. Prerequisites

Node.js was not detected on this machine. Install Node.js 18+ (https://nodejs.org) before running any of the commands below.

## 2. Create the Supabase project

1. Create a project at https://supabase.com/dashboard.
2. In the SQL editor, run [supabase/migrations/0001_init.sql](supabase/migrations/0001_init.sql). This creates every table, RLS policy, the private `attachments` storage bucket, and seeds the 8 clients.
3. Go to **Authentication > Users** and add two users manually (email + password) — one for Vijval, one for Varun. No public sign-up exists; these are the only two accounts that will ever work.
4. Copy each user's UUID from that table, open [supabase/migrations/0002_profiles_seed_template.sql](supabase/migrations/0002_profiles_seed_template.sql), replace the placeholders, and run it in the SQL editor. This is what maps each login to the display name shown throughout the app.
5. Go to **Project Settings > API** and copy the **Project URL** and **anon public key**.

## 3. Configure the app

```
cp .env.example .env
```

Fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` from step 2.5.

## 4. Run locally

```
npm install
npm run dev
```

Open the printed local URL and sign in with one of the two accounts created above.

## 5. Icons

Drop `icon-192.png` and `icon-512.png` into `public/icons/` before deploying — see `public/icons/README.txt`. Without them the PWA installs with a blank icon.

## 6. Deploy

Push this folder to a Git repo and import it into Vercel or Netlify:

- Build command: `npm run build`
- Output directory: `dist`
- Add the two `VITE_SUPABASE_*` env vars in the host's project settings.

The PWA (installable + offline app shell) is enabled automatically via `vite-plugin-pwa` — no extra config needed on the host.

## Notifications — what's implemented vs. not

- **In-app overdue/due-today banner**: always on, visible to both founders whenever anything is overdue or due today.
- **Browser notifications for tasks due within 24h**: implemented client-side (`src/lib/notifications.js`, `src/components/layout/NotificationManager.jsx`). These fire while the app is open in a browser tab or installed PWA window, checked every 5 minutes and on tab focus. Permission is requested once per browser on first load.
- **Not implemented**: true push notifications delivered while the app/browser is fully closed. That requires a server-side push service (VAPID keys + a Supabase Edge Function or similar running on a schedule) — out of scope for this pass, but the door is open to add later since Supabase can host the cron + push logic without a separate backend.

## Project structure

- `supabase/migrations/` — SQL schema, RLS, storage bucket, seed data
- `src/hooks/` — one hook per table (`useTasks`, `useExpenses`, `useJournal`, `useClients`, `useActivityLog`, `useAttachments`), each with realtime sync + optimistic writes so both founders see the same data live
- `src/pages/` — one file per route/tab (Dashboard, Deadlines, Finance, Journal, Activity)
- `src/components/` — grouped by module (`tasks/`, `finance/`, `journal/`, `activity/`, `layout/`, `common/`)
