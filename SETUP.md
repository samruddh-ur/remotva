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
