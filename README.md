# Pak Development Mission website

Website and admin panel for Pak Development Mission (PDM), Peshawar.

- **Framework:** Next.js 16 (App Router), React 19, Tailwind CSS 4
- **Database:** MySQL / MariaDB (`mysql2`)
- **Runs as:** a Node.js app (`npm run build`, then `npm start`)

## What is included

- Public site: homepage (hero, who we are, vision and mission, impact numbers, programs, projects, success stories, how donations are used, team, partners, publications, gallery, FAQ, donate), plus project, publication, gallery, events, team, volunteer, contact and donate pages.
- Volunteer and contact forms save to MySQL, with validation and spam protection (hidden field, timing check, link limit, rate limit).
- Admin panel at `/admin`: dashboard, volunteers and messages (status, notes, search, filters, delete, CSV export), and editors for homepage content, projects, team, gallery, and news and publications. Uploaded images are stored in the database, so they survive redeploys.
- Health check: `/api/health` returns only `{"database":"connected"}` or `{"database":"disconnected"}`.

## Database

Tables are created automatically on the first request, with `CREATE TABLE IF NOT EXISTS`. Starter content is inserted once, and nothing is ever dropped or deleted, so redeploying is safe. See `src/lib/schema.ts`.

The first admin is created from `ADMIN_EMAIL` and `ADMIN_PASSWORD`. The password is hashed with bcrypt.

## Environment variables

See `.env.example`. Set real values only in Hostinger. Never commit them. If `DATABASE_URL` is set (hPanel's "Connect a database" adds it), it is used instead of the separate `DB_*` variables.

## Local development

```bash
npm install
cp .env.example .env.local   # use a separate TEST database, never the live one
npm run dev
```

Without database variables, the public site still runs with its built-in content. Forms and admin then report that the database is unavailable.
