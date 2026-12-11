# Dear Tamar Website & Admin Portal Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A survivors-first, trauma-informed website for Dear Tamar, with a plain-language admin portal through which a non-technical team controls about 95% of the content.

**Architecture:** A single Next.js app (App Router) with Payload CMS 3 installed into it. The public site is in `src/app/(frontend)`, and the admin is at `/admin`. Pages are assembled from a fixed set of on-brand blocks that editors arrange. Brand tokens are defined once in code, and editors only choose named options. Content lives in Postgres (Neon in production), media in object storage, and pages are statically generated and revalidated on publish.

**Tech Stack:**
- Next.js 15 and Payload 3 (`@payloadcms/db-postgres`, `@payloadcms/richtext-lexical`, `@payloadcms/storage-vercel-blob`, `@payloadcms/email-nodemailer`).
- TypeScript, Tailwind CSS v4, `next/font`.
- Tests: Vitest (unit and integration against the Payload Local API), Playwright with `@axe-core/playwright` (end to end).

**Spec:** `docs/superpowers/specs/2026-12-11-dear-tamar-website-design.md` (read it first; section numbers below refer to it).

## Global Constraints

- Project root: `c:\Users\HP\Desktop\Tamar\web`. Run `git init` at `c:\Users\HP\Desktop\Tamar` in Task 1, with `.gitignore` covering `node_modules`, `.next`, `.env*` except `.env.example`, and `Brand Assets/*.pdf`.
- Colours: Deep Navy `#0D1F4C`, Soft Lilac `#C8B8E8`, Gold `#C9933A`; tints of 80, 60, 40 and 20% only.
- Gold and lilac are **never** text colours on white or lilac. Gold may be text on navy only. All body text is navy, or a navy tint of at least 4.5:1.
- Fonts: Playfair Display (brand name, headings, quotes) and Inter (everything else), self-hosted via `next/font`. No runtime requests to fonts.googleapis.com.
- Logo files are copied from `Brand Assets/logo/` into `web/public/brand/`.
  - `dear-tamar-logo-horizontal.svg`: header.
  - `dear-tamar-logo-stacked-on-navy.svg`: footer, navy background only.
  - `dear-tamar-icon.svg`: favicon and admin icon.
  - Never recolour, stretch or add effects.
- Editors choose block backgrounds only from `"white" | "lilac" | "navy"`. There are no free colour or font fields anywhere in the admin.
- No third-party scripts, pixels, analytics or embeds. Every `<script src>` on the public site is same-origin.
- Placeholder values are the literal prefix `[PLACEHOLDER]`, for example `[PLACEHOLDER] +234 000 000 0000`.
- Survivor-facing copy says "survivor" and "you", never "victim". Copy is gender-inclusive.
- Notification emails never contain submission content.
- Motion: fades only, and all disabled under `prefers-reduced-motion: reduce`.
- WCAG 2.2 AA. Every e2e page test runs axe with zero violations.
- Roles: `admin`, `editor`, `caseworker` (spec §9).
  - **Submissions:** readable and updatable by `admin` and `caseworker` only. This is my reading of "Caseworker: form submissions only" combined with privacy-first, so editors do not see survivors' messages.
- My calls on values the spec leaves open:
  - Quick-exit default URL: `https://www.bbc.com/weather`.
  - Esc×2 window: 1000 ms.
  - Form rate limit: 5 submissions per IP per 10 minutes.
  - Base font size: 18px.

## Review Focus

1. **Quick exit before or without JavaScript:** a survivor taps "Leave this site" while the page is still loading or JS has failed. It must still leave. The button is a real `<a href={exitUrl} rel="noreferrer">`, enhanced by JS to use `location.replace`. (Test in Task 5.)
2. **Blank or oddly formatted contact fields:**
   - An editor clears the WhatsApp field. The site must hide that option, not render a broken `https://wa.me/` link.
   - An editor types a number as `+234 (0) 803-000 0000`. The `wa.me` and `tel:` links must contain digits only, with the leading `+` kept for `tel:`.
   - (Tests in Task 3.)
3. **Double submits and flaky connections:** a survivor taps Send twice, or the request fails. Expected behaviour: the button disables while sending, exactly one submission is created, and on failure the typed message stays in the box with a plain-words error. (Tests in Tasks 7 and 6.)
4. **Drafts leaking:** an editor saves a draft of a page. The public site must keep showing the last published version, and unpublished pages must 404 publicly. (Tests in Tasks 4 and 6.)
5. **Reserved and colliding slugs:** an editor creates a page with slug `admin`, `api`, `news`, or with spaces and uppercase. Expected: a validation error in plain words, or a normalised slug, never a page that shadows a system route. (Test in Task 4.)

---

## File Structure

```
web/
  .env.example
  docker-compose.test.yml           # postgres:16 for integration tests (port 54329)
  vitest.config.mts  playwright.config.ts
  public/brand/*.svg
  src/
    payload.config.ts               # wires collections, globals, db, storage, email, admin branding
    design/tokens.ts                # colours, tints, backgrounds, contrast utils
    access/roles.ts                 # role checks used by every collection
    lib/
      contactLinks.ts               # whatsappHref / telHref / mailtoHref
      quickExit.ts                  # createEscHandler
      slug.ts                       # normaliseSlug, RESERVED_SLUGS
      submissions.ts                # validateSubmission, rateLimit
      notify.ts                     # buildNotificationEmail
      revalidate.ts                 # afterChange hooks → revalidatePath
      getPageData.ts                # fetch published page / globals for frontend
    collections/  Users.ts Media.ts Pages.ts Pillars.ts FAQs.ts Team.ts Posts.ts Submissions.ts
    globals/      ContactSettings.ts Header.ts Footer.ts Donation.ts SEO.ts
    blocks/
      backgroundField.ts            # shared select field "white|lilac|navy"
      index.ts                      # allBlocks: Block[]
      RenderBlocks.tsx
      <BlockName>/config.ts + Component.tsx   (15 blocks, spec §9)
    components/   SiteHeader.tsx SiteFooter.tsx QuickExit.tsx SkipLink.tsx ContactOptions.tsx
                  SubmissionForm.tsx motifs/WaterLines.tsx motifs/Butterfly.tsx
    app/(frontend)/ layout.tsx globals.css page.tsx [slug]/page.tsx news/page.tsx
                    news/[slug]/page.tsx sitemap.ts robots.ts api/submit/route.ts
    app/(payload)/  (generated by Payload)
    admin/        Dashboard.tsx Logo.tsx Icon.tsx getDashboardData.ts
    seed/         index.ts content/*.ts
  tests/
    unit/*.test.ts      int/*.int.test.ts      e2e/*.e2e.spec.ts
  docs/ADMIN-GUIDE.md                # plain-language guide for the founder's team
```

---

### Task 1: Scaffold, test harness, brand tokens

**Files:**
- Create: `web/` via `create-payload-app`, `web/docker-compose.test.yml`, `web/.env.example`, `web/src/design/tokens.ts`, `web/src/app/(frontend)/globals.css`, `web/public/brand/*.svg`, root `.gitignore`
- Test: `web/tests/unit/tokens.test.ts`

**Interfaces:**
- Produces:
  - `colors: { navy: '#0D1F4C', lilac: '#C8B8E8', gold: '#C9933A', white: '#FFFFFF' }`.
  - `tint(hex: string, pct: 20|40|60|80): string`, which mixes with white.
  - `contrastRatio(fg: string, bg: string): number` (WCAG relative luminance).
  - `BACKGROUNDS = ['white','lilac','navy'] as const` and `type Background = typeof BACKGROUNDS[number]`.
  - `backgroundTheme: Record<Background, { bg: string; text: string; heading: string; accent: string }>`. For lilac, `bg` is `tint(lilac, 40)`.
  - Tailwind `@theme` variables `--color-navy`, `--color-lilac`, `--color-gold`, `--color-lilac-20`, `--color-lilac-40`, `--font-serif`, `--font-sans`.

- [ ] **Step 1: Scaffold.** From `c:\Users\HP\Desktop\Tamar`, run:
  - `npx create-payload-app@latest web --template blank --db postgres`
  - `git init`
  - Add the root `.gitignore`.
  - Expected: `web/src/payload.config.ts` exists, and `pnpm dev` (or npm) serves `/admin`.
  - Add `docker-compose.test.yml` (postgres:16, port 54329, db `dear_tamar_test`).
  - Add `.env.example` with `DATABASE_URI`, `PAYLOAD_SECRET`, `BLOB_READ_WRITE_TOKEN`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `NOTIFY_EMAIL`, `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD`, `NEXT_PUBLIC_SITE_URL`.
  - Configure Vitest projects `unit` (`tests/unit`) and `int` (`tests/int`, env `DATABASE_URI=postgres://postgres:postgres@localhost:54329/dear_tamar_test`). Configure Playwright with base URL `http://localhost:3000`.
  - Copy the four logo SVGs to `public/brand/`.
- [ ] **Step 2: Write the failing test** `tests/unit/tokens.test.ts`:

```ts
import { colors, tint, contrastRatio, backgroundTheme, BACKGROUNDS } from '@/design/tokens'
test('navy body text passes AA on every background except navy', () => {
  expect(contrastRatio(colors.navy, colors.white)).toBeGreaterThanOrEqual(4.5)
  expect(contrastRatio(colors.navy, tint(colors.lilac, 40))).toBeGreaterThanOrEqual(4.5)
})
test('gold and lilac fail as text on white (guards the rule)', () => {
  expect(contrastRatio(colors.gold, colors.white)).toBeLessThan(4.5)
  expect(contrastRatio(colors.lilac, colors.white)).toBeLessThan(4.5)
})
test.each(BACKGROUNDS)('theme %s text and heading pass AA', (b) => {
  const t = backgroundTheme[b]
  expect(contrastRatio(t.text, t.bg)).toBeGreaterThanOrEqual(4.5)
  expect(contrastRatio(t.heading, t.bg)).toBeGreaterThanOrEqual(4.5)
})
test('tint(lilac, 20) is lighter than lilac', () => {
  expect(contrastRatio(tint(colors.lilac, 20), colors.white)).toBeLessThan(contrastRatio(colors.lilac, colors.white))
})
```

- [ ] **Step 3: Run** `npx vitest run --project unit tests/unit/tokens.test.ts`. Expected: FAIL (module not found).
- [ ] **Step 4: Implement `src/design/tokens.ts`** with the values above.
  - The navy theme is `{ bg: navy, text: white, heading: white, accent: gold }`.
  - Mirror the values in `globals.css` under `@theme`. Set the base font size to 18px, line-height 1.7, `.prose` max-width 68ch, and a `prefers-reduced-motion` block that sets `animation`/`transition` to none.
- [ ] **Step 5: Run** the test. Expected: PASS.
- [ ] **Step 6: Commit** `chore: scaffold Next.js + Payload app with brand tokens`.

---

### Task 2: Users and role-based access

**Files:**
- Create: `src/access/roles.ts`
- Modify: `src/collections/Users.ts`, `src/payload.config.ts`
- Test: `tests/int/access.int.test.ts`, `tests/int/helpers.ts`

**Interfaces:**
- Produces:
  - `type Role = 'admin'|'editor'|'caseworker'`, and `Users` gains a required `role` select (default `editor`) plus `name: text`.
  - `isAdmin(args): boolean`, `isStaff(args): boolean` (admin|editor), `canHandleSubmissions(args): boolean` (admin|caseworker), `publishedOrStaff(args): Where | boolean` (anonymous → `{ _status: { equals: 'published' } }`).
  - Test helpers: `getTestPayload(): Promise<Payload>`, `createUser(role: Role): Promise<User>`, `resetDb(): Promise<void>`.

- [ ] **Step 1: Write the failing test** `tests/int/access.int.test.ts`:

```ts
test('editor cannot create users', async () => {
  const editor = await createUser('editor')
  await expect(payload.create({ collection: 'users', data: { email: 'x@x.org', password: 'pw123456!', role: 'editor' }, user: editor, overrideAccess: false })).rejects.toThrow()
})
test('caseworker cannot update pages', async () => {
  const cw = await createUser('caseworker')
  const page = await payload.create({ collection: 'pages', data: { title: 'T', slug: 't', _status: 'published' } })
  await expect(payload.update({ collection: 'pages', id: page.id, data: { title: 'X' }, user: cw, overrideAccess: false })).rejects.toThrow()
})
test('only admin may change a role (editor cannot promote self)', async () => {
  const editor = await createUser('editor')
  await expect(payload.update({ collection: 'users', id: editor.id, data: { role: 'admin' }, user: editor, overrideAccess: false })).rejects.toThrow()
})
```

  (The pages collection appears in Task 4. Until then, mark the second test `test.todo` and enable it in Task 4.)
- [ ] **Step 2: Run** `docker compose -f docker-compose.test.yml up -d`, then `npx vitest run --project int tests/int/access.int.test.ts`. Expected: FAIL.
- [ ] **Step 3: Implement** `roles.ts` and the `Users` access rules:
  - `create`, `delete` and `update` of others: admin only.
  - Users may update their own `name` and `password`.
  - The `role` field has field-level `update: isAdmin`.
  - Field `admin.description` texts are written in plain language.
- [ ] **Step 4: Run.** Expected: PASS.
- [ ] **Step 5: Commit** `feat: user roles and access control`.

---

### Task 3: Media, storage, globals, and contact links

**Files:**
- Create: `src/collections/Media.ts`, `src/globals/{ContactSettings,Header,Footer,Donation,SEO}.ts`, `src/lib/contactLinks.ts`
- Modify: `src/payload.config.ts` (add the `vercelBlobStorage` plugin, enabled only when `BLOB_READ_WRITE_TOKEN` is set, else local disk)
- Test: `tests/unit/contactLinks.test.ts`, `tests/int/globals.int.test.ts`

**Interfaces:**
- Produces:
  - `whatsappHref(raw?: string|null): string|null` → `https://wa.me/<digits>`, or null if fewer than 7 digits.
  - `telHref(raw?)` → `tel:+<digits>` when the raw value starts with `+`, else `tel:<digits>`, or null.
  - `mailtoHref(raw?)` → `mailto:<trimmed>` if it matches `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`, else null.
  - A string starting with `[PLACEHOLDER]` has that prefix stripped before parsing.
- Global slugs and fields:
  - `contact-settings`: `whatsapp`, `phone`, `email`, `hours` (textarea), `emergencyNumbers` (array of `{label, number}`), `address`, `socials` (array of `{platform, url}`).
  - `header`: `navItems` (array of `{label, page: relationship pages | url}`), `quickExitLabel` (default `Leave this site`), `quickExitUrl` (default `https://www.bbc.com/weather`).
  - `footer`: `blurb`, `columns` (array of `{heading, links[]}`), `motto` (default `the story continues…`).
  - `donation`: `intro` (richText), `bankDetails` (array of `{label, value}`), `otherWays` (richText).
  - `seo`: `siteTitle`, `description`, `shareImage` (upload).
- `Media`: `alt` is required, with admin description "Describe the image for someone who can't see it". It has `imageSizes` `card` 768w, `hero` 1600w, `og` 1200×630, with `formatOptions` webp.
- Read access for globals and media: public. Update: `isStaff`.

- [ ] **Step 1: Write the failing tests** `tests/unit/contactLinks.test.ts`:

```ts
test('whatsapp strips formatting', () => expect(whatsappHref('+234 (0) 803-000 0000')).toBe('https://wa.me/23408030000000'))
test('blank whatsapp hides option', () => { expect(whatsappHref('')).toBeNull(); expect(whatsappHref(null)).toBeNull() })
test('placeholder prefix is ignored', () => expect(telHref('[PLACEHOLDER] +234 000 000 0000')).toBe('tel:+2340000000000'))
test('tel keeps plus only when given', () => expect(telHref('0803 000 0000')).toBe('tel:08030000000'))
test('bad email hides option', () => expect(mailtoHref('help at deartamar')).toBeNull())
test('good email', () => expect(mailtoHref(' help@deartamar.org ')).toBe('mailto:help@deartamar.org'))
```

  And `tests/int/globals.int.test.ts`:
  - `header` defaults include `quickExitUrl === 'https://www.bbc.com/weather'`.
  - Creating `media` without `alt` throws.
  - An anonymous `updateGlobal('contact-settings')` with `overrideAccess:false` throws.
- [ ] **Step 2: Run both.** Expected: FAIL.
- [ ] **Step 3: Implement** the files listed. Every field gets a one-line plain-language `admin.description`.
- [ ] **Step 4: Run.** Expected: PASS.
- [ ] **Step 5: Commit** `feat: media, site-wide settings globals, contact link helpers`.

---

### Task 4: Content collections, blocks schema, drafts, and revalidation

**Files:**
- Create:
  - `src/lib/slug.ts` and `src/lib/revalidate.ts`
  - `src/blocks/backgroundField.ts`, `src/blocks/index.ts`, `src/blocks/*/config.ts` (15 blocks)
  - `src/collections/{Pages,Pillars,FAQs,Team,Posts}.ts`
- Test: `tests/unit/slug.test.ts`, `tests/int/content.int.test.ts`

**Interfaces:**
- Produces:
  - `RESERVED_SLUGS = ['admin','api','news','_next','next','media','sitemap.xml','robots.txt']`.
  - `normaliseSlug(input: string): string`: lowercase, trimmed, accents removed, non-alphanumerics → `-`, repeated hyphens collapsed, ends trimmed.
  - `validateSlug(value): true | string`, which returns the message `"That address is used by the system — please choose another."` for reserved slugs.
  - `backgroundField(): SelectField`, named `background`, with options from `BACKGROUNDS` labelled `White`, `Lilac wash`, `Navy`, default `white`.
  - `allBlocks: Block[]` with slugs: `hero`, `contactOptions`, `steps`, `pillarsGrid`, `richText`, `imageText`, `quote`, `values`, `ctaBand`, `faqList`, `teamGrid`, `donateDetails`, `form`, `divider`, `emergencyNotice`.
  - Each block config has only a few fields:
    - `hero`: `heading`, `subheading`, `showContactOptions` (bool, default true), `confidentialityLine`.
    - `steps`: `items[{title, body}]`, max 4.
    - `pillarsGrid`: `pillars` relationship hasMany.
    - `faqList`: `category` select.
    - `form`: `formType` select (`survivor`|`volunteer`|`partner`|`general`), plus `intro`.
    - `divider`: `style` select (`waterLines`|`butterfly`).
    - `quote`: `text`, `attribution`.
    - `imageText`: `image`, `body`, `imageSide`.
    - All blocks except `divider` include `backgroundField()`.
  - `Pages`:
    - Fields: `title`, `slug` (unique; `beforeValidate` → `normaliseSlug`; validate `validateSlug`), `layout` (blocks: `allBlocks`), `meta {title, description, image}`.
    - `versions: { drafts: { schedulePublish: true }, maxPerDoc: 25 }`, and `livePreview` pointing to `${NEXT_PUBLIC_SITE_URL}/${slug}`.
    - Read access is `publishedOrStaff`.
  - `Pillars`: `name`, `icon` (select from a fixed set: `heart`, `mind`, `scales`, `community`), `summary`, `description` (richText), `offers` (array of `{item}`), `order`.
  - `FAQs`: `question`, `answer` (richText), `category` (`support`|`involved`|`general`), `order`.
  - `Team`: `name`, `role`, `photo`, `bio`, `order`.
  - `Posts`: `title`, `slug`, `publishedDate`, `cover`, `contentNote` (textarea, optional; description "Shown before the story, e.g. 'mentions of abuse'"), `body`, with drafts.
  - `revalidatePage`, `revalidatePost` and `revalidateGlobal` hooks call `revalidatePath` on the affected paths (`/`, `/[slug]`, `/news`, `/news/[slug]`; globals revalidate the `'layout'`). They no-op outside a Next request context so tests and seeding work.

- [ ] **Step 1: Write the failing tests** `tests/unit/slug.test.ts`:

```ts
test('normalises', () => expect(normaliseSlug('  Get Support Now! ')).toBe('get-support-now'))
test('strips accents', () => expect(normaliseSlug('Café Été')).toBe('cafe-ete'))
test.each(['admin','api','news'])('rejects reserved %s', (s) => expect(validateSlug(s)).toMatch(/used by the system/))
```

  `tests/int/content.int.test.ts`:

```ts
test('page accepts every block type', async () => {
  const layout = allBlocks.map((b) => minimalBlock(b.slug)) // helper in tests/int/helpers.ts builds required fields per slug
  const p = await payload.create({ collection: 'pages', data: { title: 'All', slug: 'all', layout, _status: 'published' } })
  expect(p.layout).toHaveLength(15)
})
test('draft edits do not leak to anonymous readers', async () => {
  const p = await payload.create({ collection: 'pages', data: { title: 'Live', slug: 'live', _status: 'published' } })
  await payload.update({ collection: 'pages', id: p.id, data: { title: 'Draft title' }, draft: true })
  const anon = await payload.find({ collection: 'pages', where: { slug: { equals: 'live' } }, overrideAccess: false })
  expect(anon.docs[0].title).toBe('Live')
})
test('unpublished page invisible to anonymous', async () => {
  await payload.create({ collection: 'pages', data: { title: 'Hidden', slug: 'hidden', _status: 'draft' }, draft: true })
  const anon = await payload.find({ collection: 'pages', where: { slug: { equals: 'hidden' } }, overrideAccess: false })
  expect(anon.docs).toHaveLength(0)
})
test('reserved slug rejected', async () => {
  await expect(payload.create({ collection: 'pages', data: { title: 'A', slug: 'Admin', _status: 'published' } })).rejects.toThrow(/used by the system/)
})
test('background choices are exactly white|lilac|navy', () => {
  expect(backgroundField().options.map((o: any) => o.value)).toEqual(['white', 'lilac', 'navy'])
})
```

  Enable the Task 2 `caseworker cannot update pages` test.
- [ ] **Step 2: Run.** Expected: FAIL.
- [ ] **Step 3: Implement** as specified.
- [ ] **Step 4: Run** `npx vitest run`. Expected: all PASS.
- [ ] **Step 5: Commit** `feat: pages, pillars, faqs, team, posts with block-based layouts and drafts`.

---

### Task 5: Site shell (layout, header, footer, quick exit)

**Files:**
- Create:
  - `src/lib/quickExit.ts`, `src/lib/getPageData.ts`
  - `src/components/{SiteHeader,SiteFooter,QuickExit,SkipLink}.tsx`, `src/components/motifs/{WaterLines,Butterfly}.tsx`
  - `src/app/(frontend)/layout.tsx`
- Test: `tests/unit/quickExit.test.ts`, `tests/e2e/shell.e2e.spec.ts`

**Interfaces:**
- Consumes: the `header`, `footer` and `contact-settings` globals (Task 3); tokens (Task 1).
- Produces:
  - `createEscHandler(onExit: () => void, windowMs = 1000, now = () => Date.now()): (e: KeyboardEvent) => void`. It fires on the second Escape within the window, and other keys reset the count.
  - `getGlobals(): Promise<{ header; footer; contact }>`, cached per request.
  - `<QuickExit label url />`:
    - It is an `<a href={url} rel="noreferrer" data-quick-exit>`.
    - On click it calls `preventDefault` and then `window.location.replace(url)`.
    - It registers the Esc handler.
    - It is fixed to the top-right on desktop and bottom-right on mobile, with a minimum 44×44px target, a navy background and white text.
  - `<WaterLines />` and `<Butterfly />` are decorative SVGs with `aria-hidden`.
- Layout details:
  - `<html lang="en">`, `SkipLink` → `#main`, `SiteHeader` (horizontal logo `alt="Dear Tamar — home"`, nav from `header.navItems`, a mobile menu button with `aria-expanded`), `<main id="main">`, `SiteFooter`.
  - The footer is navy, uses the navy-variant logo, contains contact links (via `contactLinks`), emergency numbers, the motto in Playfair Display italic, and the line "You can leave this site quickly at any time using the button in the corner, or by pressing Esc twice."
  - Fonts via `next/font/google` (self-hosted at build).

- [ ] **Step 1: Write the failing tests.**
  `tests/unit/quickExit.test.ts`:
  - Two Escapes 500 ms apart call `onExit` once.
  - Two Escapes 1500 ms apart → not called.
  - Esc, then `a`, then Esc → not called.

  `tests/e2e/shell.e2e.spec.ts`:

```ts
test('quick exit replaces history', async ({ page }) => {
  await page.goto('/about'); await page.goto('/')
  await page.route('https://www.bbc.com/**', (r) => r.fulfill({ body: 'weather' }))
  await page.getByRole('link', { name: 'Leave this site' }).click()
  await expect(page).toHaveURL(/bbc\.com\/weather/)
  await page.goBack()
  await expect(page).toHaveURL(/\/about$/) // home was replaced, not pushed
})
test('quick exit works without JavaScript', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false }); const page = await ctx.newPage()
  await page.goto('/')
  await expect(page.getByRole('link', { name: 'Leave this site' })).toHaveAttribute('href', 'https://www.bbc.com/weather')
})
test('Esc twice leaves', async ({ page }) => {
  await page.route('https://www.bbc.com/**', (r) => r.fulfill({ body: 'weather' }))
  await page.goto('/'); await page.keyboard.press('Escape'); await page.keyboard.press('Escape')
  await expect(page).toHaveURL(/bbc\.com/)
})
test('no third-party scripts or font requests', async ({ page }) => {
  const external: string[] = []
  page.on('request', (r) => { const u = new URL(r.url()); if (u.origin !== 'http://localhost:3000' && !u.hostname.endsWith('bbc.com')) external.push(r.url()) })
  await page.goto('/'); await page.waitForLoadState('networkidle')
  expect(external).toEqual([])
})
```

  (E2e tests run against `pnpm dev` with the seed from Task 9. Until Task 9 exists, run them against a page created manually in the admin, then re-run them in Task 9.)
- [ ] **Step 2: Run** `npx vitest run tests/unit/quickExit.test.ts`. Expected: FAIL.
- [ ] **Step 3: Implement** the files above.
- [ ] **Step 4: Run** the unit test (PASS), then `npx playwright test tests/e2e/shell.e2e.spec.ts` (PASS).
- [ ] **Step 5: Commit** `feat: site shell with header, footer and quick exit`.

---

### Task 6: Block components and public routes

**Files:**
- Create: `src/blocks/*/Component.tsx` (15 blocks), `src/blocks/RenderBlocks.tsx`, `src/components/ContactOptions.tsx`
- Create: `src/app/(frontend)/page.tsx`, `src/app/(frontend)/[slug]/page.tsx`, `src/app/(frontend)/news/page.tsx`, `src/app/(frontend)/news/[slug]/page.tsx`, `src/app/(frontend)/not-found.tsx`
- Test: `tests/e2e/pages.e2e.spec.ts`

**Interfaces:**
- Consumes: `allBlocks` slugs (Task 4), `backgroundTheme` (Task 1), `contactLinks` (Task 3), `getGlobals` (Task 5), `<SubmissionForm formType />` (Task 7). Until Task 7 lands, render a placeholder `<p>` for the `form` block.
- Produces:
  - `RenderBlocks({ blocks }: { blocks: Page['layout'] })`, which maps `blockType` to a component and wraps each in a `<section>` themed by `background`.
  - `ContactOptions({ contact })` renders up to three large, calm cards (WhatsApp, Call, Email), each with a line of reassurance. Any card whose href helper returns null is omitted.
  - Home is the page with slug `home`. `[slug]` uses `generateStaticParams` over published pages and calls `notFound()` for missing or unpublished pages. `generateMetadata` uses `meta`, falling back to the `seo` global.
  - The news detail page renders `contentNote` in a lilac callout above the body, starting with "Content note:".
  - Live preview is enabled via Payload's `RefreshRouteOnSave` in draft mode.
- Design per spec §7:
  - Hero: a large Playfair Display heading, an arc/bridge SVG curve, the confidentiality line in small Inter text.
  - Steps are numbered in gold on navy circles.
  - Pillars grid: 4 cards with line icons.
  - Section padding is generous (`py-24` desktop, `py-16` mobile).

- [ ] **Step 1: Write the failing test** `tests/e2e/pages.e2e.spec.ts`:

```ts
const pages = ['/', '/about', '/how-we-help', '/get-support', '/get-involved', '/contact', '/privacy', '/news']
test.each(pages)('%s has no axe violations', async ({ page }, path) => {
  await page.goto(path); const r = await new AxeBuilder({ page }).analyze(); expect(r.violations).toEqual([])
})
test('home shows survivor hero with contact options above the fold', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 }); await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('You are not alone')
  await expect(page.getByRole('link', { name: /whatsapp/i })).toHaveAttribute('href', /^https:\/\/wa\.me\/\d+$/)
  await expect(page.getByRole('link', { name: /call/i })).toHaveAttribute('href', /^tel:\+?\d+$/)
  await expect(page.getByRole('link', { name: /email/i })).toBeInViewport()
})
test('unknown and unpublished slugs 404', async ({ page }) => {
  expect((await page.goto('/does-not-exist'))!.status()).toBe(404)
})
test('blank WhatsApp hides only that card', async ({ page, request }) => {
  // helper sets contact-settings.whatsapp = '' via REST as admin, then restores it
  await withContact({ whatsapp: '' }, async () => {
    await page.goto('/')
    await expect(page.getByRole('link', { name: /whatsapp/i })).toHaveCount(0)
    await expect(page.getByRole('link', { name: /call/i })).toBeVisible()
  })
})
test('post with content note shows it before the body', async ({ page }) => {
  await page.goto('/news/seed-story-with-note'); await expect(page.getByText(/^Content note:/)).toBeVisible()
})
```

- [ ] **Step 2: Run** `npx playwright test tests/e2e/pages.e2e.spec.ts`. Expected: FAIL.
- [ ] **Step 3: Implement** the components and routes.
- [ ] **Step 4: Run.** Expected: PASS. (Re-run after Task 9 seeds content.)
- [ ] **Step 5: Commit** `feat: on-brand block components and public pages`.

---

### Task 7: Forms, submissions inbox, and privacy-safe notifications

**Files:**
- Create: `src/collections/Submissions.ts`, `src/lib/submissions.ts`, `src/lib/notify.ts`, `src/app/(frontend)/api/submit/route.ts`, `src/components/SubmissionForm.tsx`
- Modify: `src/payload.config.ts` (nodemailer email adapter from `SMTP_*`; in dev or when SMTP is unset, the console adapter)
- Test: `tests/unit/submissions.test.ts`, `tests/unit/notify.test.ts`, `tests/int/submit.int.test.ts`, `tests/e2e/forms.e2e.spec.ts`

**Interfaces:**
- Consumes: `canHandleSubmissions` (Task 2).
- Produces:
  - `type FormType = 'survivor'|'volunteer'|'partner'|'general'`.
  - The `Submissions` collection:
    - Fields: `formType`, `name?`, `contactMethod` (`whatsapp`|`phone`|`email`), `contactValue`, `safeToLeaveMessage` (`yes`|`no`|`sometimes`, survivor only), `safeTimes?`, `organisation?` (partner), `message`, `status` (`new`|`in-progress`|`closed`, default `new`), `clientToken` (unique, hidden).
    - Access: create via the API route only (`create: () => false` for REST; the route uses the Local API with `overrideAccess`); read and update with `canHandleSubmissions`; delete `isAdmin`.
    - Admin list columns: formType, status, createdAt. Name and message are not shown as columns.
  - `validateSubmission(type: FormType, data: unknown): { ok: true; value: SubmissionInput } | { ok: false; errors: Record<string,string> }`. Error messages are in plain words, e.g. `"Please tell us how you'd like us to reach you."`
  - `createRateLimiter(limit = 5, windowMs = 600_000, now = Date.now): (key: string) => boolean`, an in-memory sliding window.
  - `buildNotificationEmail(sub: { formType: FormType; id: string|number }, adminUrl: string): { subject: string; text: string }`:
    - subject `"New message in the Dear Tamar portal"`;
    - the text names the form type in words and links `${adminUrl}/collections/submissions/${id}`;
    - **no submission content**.
  - `POST /api/submit` takes a JSON body `{ formType, clientToken, website /*honeypot*/, ...fields }`:
    - Filled honeypot → `200 {ok:true}` and nothing is stored.
    - Rate limited → `429 {error:"You've sent a few messages in a short time. Please wait a little and try again, or reach us by phone or WhatsApp."}`.
    - Invalid → `400 {errors}`.
    - Duplicate `clientToken` → `200 {ok:true}`, with no second record.
    - Success → `201 {ok:true}`, then the email goes to `NOTIFY_EMAIL`.
  - `<SubmissionForm formType />`:
    - Generates `clientToken = crypto.randomUUID()` once per mount.
    - Disables Send while pending.
    - On error it keeps the field values and shows the error in an `aria-live="polite"` region.
    - On success it replaces the form with a calm confirmation ("Thank you. Your message is safe with us. Someone from our team will reach out in the way you chose.").
    - Survivor form labels: "What should we call you? (optional — a nickname is fine)", "How would you like us to reach you?", "Is it safe for us to leave a message?", "Anything you'd like to share (only what you're comfortable with)".

- [ ] **Step 1: Write the failing tests.**

```ts
// unit/submissions.test.ts
test('survivor needs contact method + value + safety answer; name optional', () => {
  const r = validateSubmission('survivor', { contactMethod: 'phone', contactValue: '0803 000 0000', safeToLeaveMessage: 'no', message: '' })
  expect(r.ok).toBe(true)
})
test('missing contact method gives plain-words error', () => {
  const r = validateSubmission('survivor', { message: 'hi' }) as any
  expect(r.errors.contactMethod).toMatch(/how you'd like us to reach you/)
})
test('rate limiter allows 5 then blocks within 10 minutes', () => {
  let t = 0; const hit = createRateLimiter(5, 600_000, () => t)
  for (let i = 0; i < 5; i++) expect(hit('ip')).toBe(true)
  expect(hit('ip')).toBe(false); t = 600_001; expect(hit('ip')).toBe(true)
})
// unit/notify.test.ts
test('notification never contains message content', () => {
  const e = buildNotificationEmail({ formType: 'survivor', id: 42 }, 'https://x.org/admin')
  expect(e.text).toContain('https://x.org/admin/collections/submissions/42')
  expect(e.subject + e.text).not.toMatch(/SECRET-MESSAGE/)
})
// int/submit.int.test.ts — call the route handler's POST directly with a Request
test('creates one submission for duplicate clientToken', async () => { /* two POSTs, same token → count === 1 */ })
test('honeypot stores nothing', async () => { /* website:'x' → 200, count === 0 */ })
test('editor cannot read submissions; caseworker can', async () => { /* find with overrideAccess:false */ })
test('email sent with no message body', async () => { /* spy on payload.sendEmail; assert args JSON lacks message text */ })
```

  `tests/e2e/forms.e2e.spec.ts`:
  - On `/get-support`, fill the survivor form and double-click Send. Exactly one POST returns 201 and the confirmation text is shown.
  - Route `/api/submit` to return 500. The typed message is still in the textarea, and the error text is visible.
- [ ] **Step 2: Run.** Expected: FAIL.
- [ ] **Step 3: Implement** the files above.
  - The rate-limit key is the first value of `x-forwarded-for`, falling back to `'local'`.
  - Wire the `form` block component (Task 6) to `<SubmissionForm>`.
- [ ] **Step 4: Run** `npx vitest run && npx playwright test tests/e2e/forms.e2e.spec.ts`. Expected: PASS.
- [ ] **Step 5: Commit** `feat: confidential forms, submissions inbox, content-free notifications`.

---

### Task 8: Admin portal branding and dashboard

**Files:**
- Create: `src/admin/{Logo,Icon,Dashboard}.tsx`, `src/admin/getDashboardData.ts`
- Modify: `src/payload.config.ts` (`admin.components.graphics.Logo/Icon`, `admin.components.beforeDashboard: ['/admin/Dashboard']`, `admin.meta.titleSuffix: ' — Dear Tamar'`, collection `admin.group`s `Website`, `Messages`, `Settings`, `People`), plus a custom SCSS that sets the admin accent to navy
- Test: `tests/int/dashboard.int.test.ts`, `tests/e2e/admin.e2e.spec.ts`

**Interfaces:**
- Produces:
  - `getDashboardData(payload, user): Promise<{ newMessages: number | null; homePageId: string|number|null }>`. `newMessages` is null for roles without submission access.
  - The dashboard shows big shortcut cards: "Edit homepage", "Update contact details & hours", "New messages (n)" (only if not null), "Add news or a story", "Help: how to use this portal" (links to the admin guide). The welcome line reads "Hello {name}. What would you like to do today?"

- [ ] **Step 1: Write the failing tests.**
  - Int: with 2 `new` submissions and 1 `closed`, an admin gets `newMessages === 2` and an editor gets `null`.
  - E2e: log in as the seeded admin. The dashboard shows "Edit homepage" and "New messages". Clicking "Update contact details & hours" lands on the contact-settings global.
- [ ] **Step 2: Run.** Expected: FAIL.
- [ ] **Step 3: Implement** the files above. Use plain-language `labels` on every collection (e.g. Pages → "Pages", Submissions → "Messages", Pillars → "What we do (pillars)").
- [ ] **Step 4: Run.** Expected: PASS.
- [ ] **Step 5: Commit** `feat: branded, plain-language admin dashboard`.

---

### Task 9: Seed content and admin guide

**Files:**
- Create: `src/seed/index.ts`, `src/seed/content/{pages,pillars,faqs,globals,posts}.ts`, `web/docs/ADMIN-GUIDE.md`
- Modify: `package.json` (script `"seed": "payload run src/seed/index.ts"`)
- Test: `tests/int/seed.int.test.ts`

**Interfaces:**
- Consumes: every collection and global slug from Tasks 2–7.
- Produces: `seed(payload: Payload): Promise<void>`, which is **idempotent** (it upserts by slug or by a natural key, and never duplicates). It creates:
  - The admin user from `SEED_ADMIN_EMAIL`/`SEED_ADMIN_PASSWORD`, only if no users exist.
  - Published pages `home`, `about`, `how-we-help`, `get-support`, `get-involved`, `contact`, `privacy`, with the section order from spec §6.
    - The home hero has heading `You are not alone.`, a subheading carrying the motto, and the confidentiality line `Whatever you share with us stays confidential. You decide what happens next.`
    - `get-support` includes the "Browsing safely" rich text, the `survivor` form, `faqList(support)` and `emergencyNotice`.
  - The four pillars with copy rewritten from guideline §1.4. The values Dignity, Courage, Compassion and Justice (§1.5), name symbolism (§1.6) and logo story (§2.1) go on the about page.
  - 8–10 FAQs across categories, including "Do I have to report to the police?" and "Is this only for women?"
  - Globals with `[PLACEHOLDER]` contact, hours, emergency numbers and bank details, and nav items in spec §6 order.
  - One post `seed-story-with-note` with a content note, and one without.
- `ADMIN-GUIDE.md`: a short plain-language guide covering logging in, editing a page and moving sections, publishing vs drafts, updating contact details, reading and closing messages, adding news, image alt text, and "things you can't break".

- [ ] **Step 1: Write the failing test** `tests/int/seed.int.test.ts`:
  - Run `seed` twice.
  - Assert the pages count is 7, pillars 4, and users 1.
  - The home page `layout[0].blockType === 'hero'` with `showContactOptions === true`.
  - `contact-settings.phone` starts with `[PLACEHOLDER]`.
  - No seeded string matches `/\bvictim/i`. (Serialise all seeded docs and test.)
- [ ] **Step 2: Run.** Expected: FAIL.
- [ ] **Step 3: Implement** the seed and write `ADMIN-GUIDE.md`.
- [ ] **Step 4: Run** `npx vitest run`, then `pnpm seed && pnpm dev`, then `npx playwright test`. Expected: all PASS, including the e2e suites from Tasks 5–8 against the seeded content.
- [ ] **Step 5: Commit** `feat: idempotent seed content and team admin guide`.

---

### Task 10: SEO, sitemap, performance, and launch readiness

**Files:**
- Create: `src/app/(frontend)/sitemap.ts`, `src/app/(frontend)/robots.ts`, `src/app/(frontend)/opengraph-image.png` (from the stacked logo on a lilac wash; export via a script or by hand), `src/app/icon.svg` (copy of `dear-tamar-icon.svg`)
- Modify: `web/README.md` (setup, env, Neon and Vercel Blob provisioning, deploy steps, backups note)
- Test: `tests/e2e/seo.e2e.spec.ts`

**Interfaces:**
- Consumes: published pages and posts (Task 4), the `seo` global (Task 3).
- Produces:
  - `sitemap()` lists every published page (home as `/`) and post.
  - `robots()` allows `/` and disallows `/admin` and `/api`.

- [ ] **Step 1: Write the failing test.**
  - `/sitemap.xml` contains `/get-support` and not `/hidden`.
  - `/robots.txt` contains `Disallow: /admin`.
  - Home has `<meta property="og:image">` and a `<title>` ending `Dear Tamar`.
  - The favicon link points to `/icon.svg`.
- [ ] **Step 2: Run.** Expected: FAIL.
- [ ] **Step 3: Implement** the files above. Write the README.
- [ ] **Step 4: Run** `npx playwright test tests/e2e/seo.e2e.spec.ts` (PASS). Then run `pnpm build && pnpm start` and a mobile Lighthouse check on `/`. Expected: Performance ≥ 90, Accessibility 100, and no CLS from fonts. Record the scores in the commit message.
- [ ] **Step 5: Commit** `feat: sitemap, robots, social image, launch readme`.
- [ ] **Step 6: Stop and ask the user** before creating any Neon project, Vercel project or deployment. Those are outward-facing actions.
