# Remotva — backend setup (Phase 1)

The app currently runs on mock data. These steps connect it to a real
**Supabase** (Postgres + Auth) database. You do the account/credential steps;
the code for everything else is already in place.

## 1. Create the Supabase project

1. Go to <https://supabase.com>, sign in, and create a new project.
2. Choose a strong **database password** and keep it — you'll need it below.
3. Wait for the project to finish provisioning (~2 min).

## 2. Grab your credentials

In the Supabase dashboard:

- **Project Settings → Database → Connection string → Prisma / URI**
  - Pooled URL (port `6543`) → `DATABASE_URL`
  - Direct URL (port `5432`) → `DIRECT_URL`
- **Project Settings → API**
  - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
  - `anon` `public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - `service_role` key → `SUPABASE_SERVICE_ROLE_KEY` (server-only)

## 3. Configure env

```bash
cp .env.example .env
```

Fill in the real values from step 2. (`.env` is gitignored.)

## 4. Create the schema and seed it

```bash
npm run db:migrate    # creates tables from prisma/schema.prisma
npm run db:seed       # loads the current demo jobs/applications/community data
```

Sanity-check in a GUI:

```bash
npm run db:studio     # opens Prisma Studio at http://localhost:5555
```

## 5. Link auth users to app rows

Supabase stores accounts in `auth.users`. Our `User` table mirrors that id.
Add this trigger in the Supabase **SQL Editor** so a `User` row is created on
sign-up:

```sql
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into "User" (id, email, role, "createdAt")
  values (new.id, new.email, 'SEEKER', now())
  on conflict (id) do nothing;
  return new;
end; $$;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
```

## 6. Enable Google sign-in (optional but recommended)

The "Continue with Google" button is already in the UI and wired to the
`/auth/callback` route — you just need to turn the provider on:

1. In **Google Cloud Console** → *APIs & Services → Credentials*, create an
   **OAuth 2.0 Client ID** (type: Web application).
   - Authorized redirect URI:
     `https://<project-ref>.supabase.co/auth/v1/callback`
2. Copy the **Client ID** and **Client Secret**.
3. In Supabase → **Authentication → Providers → Google**, paste them and enable.
4. In Supabase → **Authentication → URL Configuration**, add your app URLs to
   **Redirect URLs**:
   - `http://localhost:3000/auth/callback` (dev)
   - `https://<your-domain>/auth/callback` (prod)

That's it — the button will start the OAuth flow. (Email/password works with
no extra setup.)

## 7. Enquiry form (Formspree) — optional

The **Talk to us** page (`/contact`) posts to Formspree, so enquiries land in
your inbox with no backend:

1. Create a form at <https://formspree.io> and copy its endpoint
   `https://formspree.io/f/<id>`.
2. Put just the `<id>` in `NEXT_PUBLIC_FORMSPREE_ID` (in `.env` locally, and in
   Netlify env vars for production).

Until it's set, the form shows a friendly "not connected yet" notice.

## 8. AI resume analysis (Google Gemini — free) — recommended

The onboarding flow scores the candidate's resume/profile with real AI. It
uses **Google Gemini's free tier**; without a key it falls back to a built-in
mock so the flow still works.

1. Go to <https://aistudio.google.com/apikey> (sign in with a Google account)
   and **Create API key** — the free tier needs no credit card.
2. Put it in `.env` (and Netlify env) as `GEMINI_API_KEY`.
3. Optional: set `GEMINI_MODEL` (defaults to `gemini-2.0-flash`).

The results screen shows "Analysed live by AI (Gemini)" once it's active.
The key is only ever used server-side — never exposed to the browser.

## 9. Payments (Stripe) — optional

The `/pricing` **Growth** and **Scale** buttons start a Stripe Checkout
session. Until Stripe is set, they fall back to the post/sign-up flow.

1. In the **Stripe dashboard**, grab your **Secret key** → `STRIPE_SECRET_KEY`.
2. Add a webhook endpoint pointing at `https://<domain>/api/stripe/webhook`,
   subscribe to `checkout.session.completed` / `invoice.paid` /
   `customer.subscription.deleted`, and copy its signing secret →
   `STRIPE_WEBHOOK_SECRET`.
3. Prices are defined server-side in `src/lib/stripe/config.ts`
   (Growth $49 one-time, Scale $358/mo) — edit there to change them.

## 10. Deploy to Netlify

The app is Netlify-ready (`netlify.toml` + the official Next.js plugin, so
server actions / Claude / Supabase run in Netlify Functions — secrets stay
server-side).

1. Push this repo to GitHub and **Import** it in Netlify (build command and
   plugin are picked up from `netlify.toml`).
2. In **Site settings → Environment variables**, add everything from your
   `.env` (Netlify never reads your local `.env`).
3. Apply migrations to your production database once, from your machine:
   ```bash
   npx prisma migrate deploy
   ```
4. Update Supabase → **Authentication → URL Configuration** redirect URLs and
   your Google OAuth client to use the real domain
   (`https://store.trishulaero.com/auth/callback`, or your Remotva domain).

## What's already wired in the code

- `prisma/schema.prisma` — full domain model (users, profiles, companies,
  jobs, applications, saved jobs, alerts, community posts)
- `prisma/seed.ts` — loads `src/data/*` mock content into the DB
- `src/lib/db.ts` — Prisma client singleton
- `src/lib/supabase/{client,server,middleware}.ts` — Supabase Auth for
  Client/Server Components and session refresh
- `src/middleware.ts` — refreshes sessions and guards `/dashboard` + `/post`
  (no-ops until Supabase env vars are set, so the app keeps working now)

## Next (once the DB is live)

- Swap the pages that import `src/data/*` to read from `db` instead
- Build `/login` + `/signup` (Supabase Auth UI)
- Turn the post form, save/apply, stage changes, and alert rules into server
  actions that write to the DB
- Then Phase 2 (job ingestion) and Phase 3 (Claude API)
