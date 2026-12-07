# My Prompt Vault

A private, personal prompt library — a warm Neumorphic Soft UI / Glassmorphism
web app built with Next.js 14 (App Router) + Tailwind CSS. Your prompts live in
your browser's localStorage; there is no server database and no account.

All seed prompts are original writing created for this vault. No third-party
content is included.

## Features

- **Library** (`/`): prompt cards with search, category filter, AI-tool filter,
  favourites-only toggle, favourite button, copy-prompt button, and a detail
  modal with the full prompt text.
- **Stats**: total prompts, categories, favourites — shown on the home page.
- **Admin panel** (`/admin`): PIN-gated add / edit / delete prompts, create new
  categories from the form, change the admin PIN, export a JSON backup and
  import a JSON backup (merged by prompt ID).
- **Persistence**: localStorage (`prompt-vault-data-v1`). Export JSON regularly —
  clearing browser data wipes the vault.

## Admin PIN

Default PIN: **1234**. Change it in the Admin panel (Settings → Change admin PIN).
The PIN is stored in localStorage (`prompt-vault-pin`) on the same browser.

## Run locally

```bash
cd prompt-vault
npm install
npm run dev      # http://localhost:3000
npm run build    # production build check
npm start        # serve the production build
```

## Deploy to Vercel

Option A — Vercel dashboard: import this folder as a new project (framework:
Next.js, defaults are fine) and deploy.

Option B — Vercel CLI:

```bash
npx vercel        # link + preview deploy
npx vercel --prod # production deploy
```

No environment variables are needed.

## Project structure

```
app/
  layout.tsx      Header (glass) + footer shell
  page.tsx        Library: search, filters, stats, cards, detail modal
  admin/page.tsx  PIN gate + CRUD + export/import + PIN change
  globals.css     Neumorphic / glass design system
lib/
  types.ts        Prompt type, tool list, category colours
  seed.ts         12 original sample prompts
  store.ts        localStorage load/save, PIN, export/import helpers
```

## Design

Modern Neumorphic Soft UI / Skeuomorphism / Minimalist + Glassmorphism:
warm off-white background, soft embossed buttons, subtle inner + outer
shadows (raised / pressed states), rounded corners throughout, minimal
typography, translucent glass cards with soft blur and light borders.
