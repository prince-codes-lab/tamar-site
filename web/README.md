# Dear Tamar website

The public website and team portal for Dear Tamar. Dear Tamar supports survivors of sexual violence, whoever they are.

- **Website:** Next.js 16 (App Router). The pages are built from content blocks the team edits.
- **Team portal:** Payload CMS 3 at `/admin`, in the same app. Non-technical staff manage pages, news, FAQs, the team, contact details, the header and footer, donation details and messages.
- **Data:** Postgres. Locally it runs in Docker; in production it runs on Neon. Uploaded images go to Vercel Blob in production and to local disk in development.

The guide for the team is inside the portal, under **Help**. A printable copy is at [docs/ADMIN-GUIDE.md](docs/ADMIN-GUIDE.md).

## Privacy rules built into the code

Please keep these when you change anything:

- **No third-party requests.** There is no analytics, no tracking pixels, no external fonts (`next/font` self-hosts them) and no embeds. An e2e test fails if a page calls another domain.
- **Notification emails contain no message content.** They only say "a new message is waiting". The message itself is read inside the portal.
- **Only admins and caseworkers can read messages.** Editors cannot see them.
- **The "Leave this site" button** and **Esc pressed twice** replace the browser history entry.
- **No referrer is sent** to other sites (`referrer: no-referrer`).

## Running it locally

You need Node 20.9 or newer and Docker Desktop.

```bash
cp .env.example .env          # then set PAYLOAD_SECRET and SEED_ADMIN_PASSWORD
npm install
npm run db:dev                # Postgres on localhost:54328
npm run seed                  # starter pages, FAQs, news and the first admin account
npm run dev                   # http://localhost:3000 and http://localhost:3000/admin
```

`npm run seed` is safe to run again. It updates the starter content in place and never creates a second admin.

### Tests

```bash
npm run db:test               # throwaway Postgres on localhost:54329 (in memory)
npm run test:unit             # pure logic: colours/contrast, slugs, contact links, quick exit, forms
npm run test:int              # Payload against the test DB: access rules, globals, submissions, seed
npm run test:e2e              # Playwright + axe: pages, quick exit, forms, portal, SEO
```

The e2e tests use the **dev** database. They expect it to be seeded and log in as `SEED_ADMIN_EMAIL`.

## Environment variables

| Variable | What it is |
| --- | --- |
| `DATABASE_URI` | Postgres connection string. On Neon, use the **pooled** connection string. |
| `PAYLOAD_SECRET` | A long random string. It signs portal logins. If you change it, everyone is logged out. |
| `NEXT_PUBLIC_SITE_URL` | The public address, e.g. `https://deartamar.org`. Used for the sitemap, social cards and live preview. |
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob token. If it is empty, uploads are saved to local disk (development only). |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | The mail server for notification emails. If `SMTP_HOST` is empty, emails are printed to the console. |
| `EMAIL_FROM` | The sender address for notifications. |
| `NOTIFY_EMAIL` | Who is told when a new message arrives (a shared team inbox is best). |
| `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD` | The first admin account, created by `npm run seed` only when there are no users yet. |

## Deploying (Vercel + Neon + Vercel Blob)

1. **Neon:** create a project in a region close to the team and copy the **pooled** connection string.
2. **Vercel:**
   - Import the repository and set the **Root Directory** to `web`.
   - Set the **Build Command** to `npm run ci`. This applies database migrations, then builds.
3. **Vercel Blob:** in the Vercel project, open **Storage**, create a Blob store and connect it. This adds `BLOB_READ_WRITE_TOKEN`.
4. **Environment variables:** add the remaining variables from the table above for Production (and Preview, if you use it).
5. **Deploy.** Then run the seed once against production from your machine. Point `DATABASE_URI` at Neon and set `BLOB_READ_WRITE_TOKEN`:
   ```bash
   npm run seed:prod
   ```
   Use `seed:prod`, not `seed`, against production. The development seed lets Payload push schema changes and leaves a "dev" marker that blocks `payload migrate` during deploys.
6. **Hand over:**
   - Log in at `/admin` with the seed admin and change its password.
   - Invite the team from **Staff accounts**.
   - Replace every `[PLACEHOLDER]` in **Contact details & hours**, the cost FAQ and the privacy notice.

### Changing the data model

Local development lets Payload update the dev database schema automatically. Production only changes through migrations, so after changing a collection, global or block:

```bash
npx payload migrate:create describe-the-change
```

Commit the new files in `src/migrations/`. The next deploy applies them (`npm run ci`).

## Backups

- **Neon** keeps a restore window (point-in-time restore); its length depends on your plan. Before any large content change or migration, create a **branch** in Neon: it is an instant copy you can go back to.
- **For an off-site copy**, run `pg_dump "$DATABASE_URI" > dear-tamar-YYYY-MM-DD.sql` on a schedule and keep it somewhere private. It contains survivors' messages: store it encrypted and limit who can open it.
- **Images** live in Vercel Blob and are not covered by database backups.
- **Closed messages:** agree how long they are kept, and delete them from the portal when that time is up. Keeping less is the safest backup policy.

## Where things are

| Path | What lives there |
| --- | --- |
| `src/collections`, `src/globals` | What the team can edit, and who may do what (`src/access/roles.ts`) |
| `src/blocks` | The 15 page blocks: their portal fields (`index.ts`) and how they look (`components/`) |
| `src/app/(frontend)` | Public routes, the sitemap, the submit API and the preview routes |
| `src/admin` | Portal branding, the dashboard and the in-portal Help guide |
| `src/seed` | Starter content |
| `src/design/tokens.ts` | Brand colours, plus a contrast checker that the tests use |
