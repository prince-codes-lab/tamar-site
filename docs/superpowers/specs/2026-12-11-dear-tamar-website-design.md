# Dear Tamar — Website & Admin Portal Design

Date: 2026-12-11
Status: Draft for approval

## 1. Intent

Dear Tamar is a holistic NGO supporting survivors of sexual violence, regardless of gender. Motto: *the story continues…* The website must make a survivor, possibly frightened and possibly on a shared device, feel calm, believed and safe within seconds, and show them a gentle, confidential way to reach a person. Everyone else (donors, partners, volunteers, institutions) is served fully, but second.

The founder's brief: calm, comfort and belonging; human, not corporate or clinical; minimalist with generous whitespace, clean typography, soft visual elements, warm imagery; elegant, not decorative; detailed and well structured; sensitive, compassionate, inclusive and trauma-informed; hope, dignity, trust and reassurance, without emotional or distressing imagery; faithful to the existing brand identity.

The founder's team is not technical. They need a down-to-earth admin portal that controls about 95% of the site.

## 2. Goals, non-goals, anti-goals

**Goals**
- Survivors first: a reassuring message and three contact routes (WhatsApp, phone, email) visible on the homepage above the fold, and reachable from every page.
- A quick-exit button on every page.
- Detailed, well-structured content covering who they are, what they do (the four pillars), their approach, and how to connect or support.
- A non-technical team can edit about 95% of the site: every page's sections and wording, images, menus, contact details, hours, programmes, FAQs, team, news, and footer, without being able to break the design.
- Brand-faithful: the Deep Navy, Soft Lilac and Gold palette, Playfair Display and Inter, and the logo, used per the guideline.
- Accessible (WCAG 2.2 AA) and fast on low-end phones and slow connections.

**Non-goals (v1)**
- Online payment processing. Donations show bank details and a "talk to us" route (placeholders).
- Multilingual content.
- Live chat, survivor accounts, or booking systems.
- A blog-heavy media site. A simple news/stories section is enough.

**Anti-goals (failure even if it "works")**
- Feels corporate, clinical, or like a charity fundraising machine.
- Any distressing imagery or wording: no bruised faces, no hands over mouths, no graphic descriptions.
- Tracking survivors: third-party analytics, ad pixels, or embeds that leak visits.
- Forms that demand more information than needed, or make "safe to contact you?" an afterthought.
- Editors can wreck the layout (free colours, free font sizes, arbitrary HTML).

## 3. Constraints

- **Brand (from `Brand Assets/Brand Guildline - Dear Tamar.pdf`)**
  - Deep Navy `#0D1F4C`: truth, justice, strength.
  - Soft Lilac `#C8B8E8`: compassion, gentleness, hope.
  - Gold `#C9933A`: royalty, worth, triumph.
  - Tints at 80, 60, 40 and 20% are allowed.
  - Playfair Display is for the brand name, headings and pull quotes. Inter is for body text, labels and UI.
  - Logo rules: no stretching, recolouring, effects, or layout swaps. Clear space is ⅓ of the logo width (stacked) or ½ (horizontal).
- **Logo files** (extracted, vector): `Brand Assets/logo/`
  - `dear-tamar-logo-horizontal.svg` for the header.
  - `dear-tamar-logo-stacked.svg` as the primary logo.
  - `dear-tamar-icon.svg` for the favicon and app icon.
  - `dear-tamar-logo-stacked-on-navy.svg` for the footer. Its lower half is transparent, so it is valid on navy only.
- **Contrast facts that shape the design:**
  - Gold on white is about 2.7:1, which fails for text. Gold is decorative only (rules, icons, small accents), or used as text on navy.
  - Lilac on white fails for text. Lilac is used for backgrounds and washes only.
  - All body text is navy, or a navy tint of at least 4.5:1.
- **Contact details** are placeholders until the founder supplies real ones: WhatsApp, phone, email, hours, emergency numbers, and bank details.
- **Copy:** seeded from the brand guideline (mission, vision, pillars, values, the symbolism of the name and logo), rewritten in warm, plain, survivor-facing language. Words to prefer: *survivor*, *you*, *when you're ready*, *at your pace*. Avoid *victim* in survivor-facing copy.

## 4. Approaches considered

1. **Next.js + Payload CMS + Postgres (chosen).** The admin lives in the same app at `/admin`, with a block-based page builder, live preview, drafts and versions, roles, and a media library. Survivor form submissions stay in the organisation's own database. Cost: more developer setup and upkeep (database, backups, upgrades).
2. **Astro + Sanity.** A polished hosted editor and the lowest maintenance. Rejected: content lives with a third party, forms need another service, and it is less of a single "one portal for everything".
3. **WordPress + custom theme.** Familiar and cheap. Rejected: plugin and security churn, easy for editors to drift off-brand, and trackers tend to creep in. This conflicts with a privacy-first, trauma-informed site.

The user chose option 1.

## 5. Architecture (decided)

- **Next.js (App Router, TypeScript) with Payload CMS 3** installed into the same Next.js app. The admin is at `/admin`.
- **Database:** Postgres (Neon) via `@payloadcms/db-postgres`.
- **Media storage:** object storage (Vercel Blob or any S3-compatible service) via Payload's storage adapter, because serverless hosts have no persistent disk. Images are served through `next/image`.
- **Hosting:** Vercel (my call; any Node host works).
- **Styling:** Tailwind CSS with brand tokens defined once (colours, tints, type scale, spacing, radii). Editors never pick raw colours. Where a block offers a choice, they pick a named background ("White", "Lilac wash", "Navy").
- **Fonts:** Playfair Display and Inter, self-hosted via `next/font` (no runtime requests to Google).
- **Rendering:** pages are statically generated and revalidated on publish (Payload `afterChange` hook → `revalidatePath`), so they are fast and cheap.
- **Email notifications:** sent over SMTP (provider placeholder) via Payload's email adapter.

## 6. Site structure & pages

Header: horizontal logo · About · How we help · Get support · Get involved · Contact · **[Leave this site]** (always visible; on mobile, pinned at the bottom-right).

| Page | Purpose | Default sections (all editable blocks) |
|---|---|---|
| Home | Survivor doorway + overview | Hero ("You are not alone." + motto) with 3 contact options and a confidentiality line → "What happens when you reach out" (3 steps) → Four pillars → Our approach → Why "Dear Tamar" → Ways to support → gentle closing CTA |
| About | Who we are | Story, vision, mission, values (Dignity, Courage, Compassion, Justice), name symbolism, logo story (bridge, water, butterflies), team |
| How we help | What we do in detail | One section per pillar: Physical wholeness & medical advocacy; Mental & emotional restoration; Legal & justice advocacy; Societal rebuilding |
| Get support | For survivors, deliberately quiet | What to expect, confidentiality promise, contact options + hours, gentle contact form, FAQs, "Browsing safely" guidance (clearing history, private windows), emergency numbers |
| Get involved | Supporters | Donate (bank details placeholder), volunteer form, partner form, sensitivity training for institutions, families and churches |
| News & stories | Updates | List and detail pages. Each post has an optional "content note" shown before the body |
| Contact | Everyone | Contact options, hours, general enquiry form |
| Privacy | Trust | How data is handled. Editable |

Editors can create new pages from the same blocks and add them to the menu.

## 7. Visual design direction

- Lots of white. Soft lilac washes (20–40% tint) as section backgrounds, alternating with white. One navy band at most per page (footer or a closing CTA).
- Playfair Display for headings and pull quotes, sentence case and generous size. Inter for body text, 17–18px base, relaxed line-height (~1.7), maximum ~68ch line length.
- Soft geometry: large radii, no hard shadows (the brand forbids effects on the logo, and the site carries that restraint through).
- Motifs from the logo used quietly: the three water lines as section dividers, a small butterfly as a list marker or ornament, an arc or bridge curve in the hero.
- Imagery: nature and symbolism (water, light, trees and new growth, sky), plus abstract and textural images, following the brand's imagery catalogues 2 and 3. People appear only in calm, dignified, non-identifying ways. Until licensed photos exist, use soft abstract washes and SVG motifs (no stock photos of distress).
- Motion: slow fades only, all disabled under `prefers-reduced-motion`.

## 8. Trauma-informed & safety features

- **Quick exit:**
  - A fixed button labelled "Leave this site" on every page.
  - Clicking it replaces the current history entry (`location.replace`) with a neutral URL that editors can set (default: a weather site) and opens nothing new.
  - Pressing Esc twice does the same.
  - A short note on Get support explains it.
- **No tracking:** no third-party analytics, pixels, or social embeds by default. If the team wants numbers later, use cookieless first-party analytics only.
- **Forms ask little:**
  - Name is optional ("a first name or nickname is fine").
  - The survivor picks how to be contacted (WhatsApp, phone, or email).
  - "Is it safe for us to leave a message?" (yes / no / only at certain times), and a free-text message.
  - Each form states clearly what happens next and how fast.
- **Notification emails contain no message content.** They say "A new message has arrived in the portal" with a link. Content stays in the database behind login.
- **Language:** believing, non-judgemental, gender-inclusive ("whoever you are, whatever happened"). No pressure to report or disclose.
- **Emergency line:** "If you are in immediate danger, call [emergency number]" in the footer and on Get support (placeholder numbers).

## 9. Admin portal (the 95%)

**Principles:** plain language everywhere; every field has a one-line helper text; editors choose from on-brand options, never raw styles; nothing they can do breaks the layout.

**Globals (single settings screens)**
- **Contact & hours:** WhatsApp number, phone, email, hours text, emergency numbers, address (optional), social links. Used everywhere on the site from this one place.
- **Header & menu:** menu items (link to page or URL), order, quick-exit label and destination.
- **Footer:** short text, link columns, motto.
- **Donation details:** bank details and other ways to give.
- **SEO defaults:** site title, description, share image.

**Collections**
- **Pages:** title, slug, SEO, and a **layout** built from blocks (below). Drafts, scheduled publish, version history, live preview.
- **Pillars / programmes:** name, icon, short summary, full description, what we offer (list). Shown on Home, How we help and pillar detail sections.
- **FAQs:** question, answer, category (Support / Get involved / General).
- **Team:** name, role, photo (optional), short bio, display order.
- **News & stories:** title, date, cover image, optional content note, body.
- **Media:** uploads with required alt text (helper: "describe the image for someone who can't see it").
- **Form submissions:** read-only inbox with filters by form type and a status field (New / In progress / Closed). Only staff roles can see it.
- **Users:** roles below.

**Blocks for the page builder**
Hero · Contact options · Steps · Pillars grid · Rich text · Image + text · Quote · Values · Call-to-action band · FAQ list · Team grid · Donate details · Form (choose: Survivor contact / Volunteer / Partner / General) · Divider (water lines / butterfly) · Emergency notice.

Each block has only a few options: background ("White", "Lilac wash", "Navy"), alignment where it makes sense, and on/off toggles.

**Roles**
- **Admin:** everything, plus user management.
- **Editor:** all content and settings except users.
- **Caseworker:** form submissions only.

**Portal look:** the Dear Tamar logo and colours. The dashboard has big shortcuts ("Edit homepage", "Update contact details", "New messages (n)", "Add news").

**Must stay in code (the remaining ~5%):** the design system itself (colours, fonts, spacing), block designs, the quick-exit behaviour, and form field definitions.

## 10. Seed content

On first deploy, a seed script creates:
- every page with the default sections above, filled with copy drawn from the brand guideline and rewritten for warmth;
- the four pillars and 8–10 starter FAQs;
- placeholder contact, hours, emergency and bank details, clearly marked `[PLACEHOLDER]`;
- an admin user from environment variables.

## 11. Quality bar

- WCAG 2.2 AA: keyboard navigation, visible focus, semantic landmarks, skip link, contrast as in §3, form errors in words.
- Performance: Lighthouse ≥ 90 on mobile for Home; no layout shift from fonts.
- SEO: per-page meta, sitemap, robots, Open Graph image from the brand.
- Security: admin behind login, rate-limited forms with a honeypot (no third-party CAPTCHA), environment-only secrets, daily database backups (provider feature).

## 12. Left to the builder

- Exact type scale, spacing scale and component styling within §7.
- Icon set for the pillars (simple line icons, navy/gold).
- Wording of seeded copy, within the tone in §3 and §8.
- Choice of SMTP provider and media storage adapter.
- Test strategy (component, access-control, form and quick-exit tests at minimum).

## 13. Open items needing the founder

- Real WhatsApp, phone, email, hours, emergency numbers, bank details.
- Licensed photography (or confirmation that the brand-catalogue images may be used online).
- Domain name.
- Who should receive notification emails.
