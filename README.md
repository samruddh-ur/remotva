# Remotva

Your remote-career concierge — an AI-assisted platform for remote job search
and hiring. Job seekers get AI matching, resume optimization, cover letters, an
application tracker, salary insight and skill-gap analysis; companies post
genuinely-remote roles and reach only candidates who fit on skills and time
zone.

## Stack

- **Next.js 16** (App Router, TypeScript) + **Tailwind v4**
- **Supabase** — Postgres + Auth (Google OAuth) + storage
- **Prisma** (v6) — schema + queries
- **Formspree** — enquiry form
- **Stripe** — job-posting checkout
- **Netlify** — hosting (SSR / server actions on Netlify Functions)

The app runs on bundled **mock data** until you provision the backend, then
transparently switches to live data. See [SETUP.md](SETUP.md).

## Develop

```bash
npm install
npm run dev            # http://localhost:3000
```

## Backend / deploy

Follow [SETUP.md](SETUP.md): create the Supabase project, fill `.env`
(from `.env.example`), then:

```bash
npm run db:migrate     # create tables
npm run db:seed        # load demo data
```

Deploy to Netlify by importing this repo (build + plugin come from
`netlify.toml`); set the same env vars in the Netlify dashboard.

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Dev server |
| `npm run build` | Production build |
| `npm run db:migrate` | Apply Prisma migrations |
| `npm run db:seed` | Seed demo data |
| `npm run db:studio` | Prisma Studio |

## Status

Front end is complete. Backend wiring (auth, persistence, Stripe, Claude AI)
is gated behind credentials and turns on as each is configured — see the
"Status" section of [SETUP.md](SETUP.md).
