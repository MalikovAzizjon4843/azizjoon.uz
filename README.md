# azizjoon.uz

Personal portfolio of Azizjon Malikov — Vue 3 + Vite, deployed on Vercel.
The UI follows the "Liquid Glass" design in [`design/liquid-glass-2.html`](design/liquid-glass-2.html).

## Stack

- Vue 3 (`<script setup>`), Vue Router, Pinia, vue-i18n (uz / ru / en)
- SCSS design system in `src/styles/` (tokens, glass material, background)
- three.js for the 3D gem badge (lazy-loaded, SVG fallback)
- Project catalog with case-study pages and a screenshot lightbox
- Vercel serverless function `api/contact.js` for the contact form → Telegram

## Project layout

```
api/contact.js            POST /api/contact — validates and forwards to Telegram
src/components/           UI components (TopBar, HeroSection, GemBadge, ContactForm, …)
src/data/portfolio.js     Profile, highlights, experience
src/data/projects.js      Project catalog (home carousel, /projects, /projects/:slug, sitemap)
src/i18n/{uz,ru,en}.json  UI copy
src/lib/                  Code shared by the browser and the API (form validation)
src/styles/               Design tokens, glass material, background, base
public/projects/<slug>/   Project covers and screenshots
src/config/site.js        Canonical site URL
scripts/                  Build helpers (sitemap, robots.txt, catalog checks)
design/                   Design reference (not part of the build)
```

## Projects

Every project is one entry in [`src/data/projects.js`](src/data/projects.js);
the schema is documented at the top of that file.

To add a project:

1. Add an object to the list with a unique `slug` (lowercase, `a-z0-9-`), an
   `order`, `category`, `status`, `year` and `stack`.
2. Fill `content.uz`, `content.ru` and `content.en`. Only `title` is required;
   empty `summary` / `problem` / `solution` / `result` / `highlights` are simply
   not shown. `summary` is one paragraph under the page header.
3. To show it in the home carousel, set `featured: true` **and** add the slug to
   `FEATURED_ORDER` (that list sets the carousel order).
4. Create `public/projects/<slug>/` for its images (see below).

Optional fields:

- `category: 'lab'` — experiments; keeps the "personal" list to real products.
- `related: ['slug', …]` — the "Related projects" block on the project page.
  Left out, the page shows up to three projects from the same category.
- `brief: true` — a short project: a smaller card on `/projects` and a compact page.
- `status: 'stopped'` — a discontinued project: grey status label, listed last
  in its category, never featured, and its `year` must not end with `now`.
- `sampleData: true` — the screenshots show sample data (names, phones, amounts
  replaced); adds a short note under the gallery.

A project without a `cover` gets a compact glass header instead of a cover
frame, and a project without `screenshots` has no gallery section. Cards on the
home carousel and `/projects` show the cover when there is one.

`npm run build` regenerates `public/sitemap.xml` from the catalog first and
fails if the catalog is inconsistent (duplicate slugs, unknown category or
status, a `related` slug that does not exist, missing image files, …). Run `npm run sitemap` to check it on its own.

Everything in `projects.js` is public. Never add server IP addresses, database
names, usernames, tokens, clients' phone numbers or emails, internal domains,
or links to admin panels that need a login.

### Screenshots

Put images in `public/projects/<slug>/` and reference them from the project:

```js
cover: '/projects/rtam/cover.webp',
screenshots: [
  { src: '/projects/rtam/01.webp', caption: { uz: '…', ru: '…', en: '…' } },
  { src: '/projects/rtam/02.webp', caption: { uz: '…', ru: '…', en: '…' } }
]
```

- Format **WebP**, **1600 × 1000** (16:10) — the cover too.
- Under **300 KB** each, e.g. `cwebp -q 82 input.png -o 01.webp` or squoosh.app.
- Names: `cover.webp`, then `01.webp`, `02.webp`, … (3–8 is plenty).
- **Blur or replace personal data** before adding: full names, PINFL, passport
  data, phone numbers, addresses, internal document numbers and confidential
  amounts. For internal government systems, get permission first; without it,
  show the general interface or a diagram instead.

## Site URL and language links

- `src/config/site.js` exports `SITE_URL` (`https://www.azizjoon.uz`, the host
  Vercel redirects to). Canonical, Open Graph and JSON-LD tags, the sitemap and
  `robots.txt` all read it — change the domain there only.
- `?lang=uz|ru|en` on any page sets and saves the language, then the parameter
  is removed from the URL. Use it for language-specific links, e.g.
  `https://www.azizjoon.uz/?lang=en`.
- The CV is served per language from `public/cv/` (see `resume` in
  `src/data/portfolio.js`).

## Development

```bash
npm install
npm run dev
```

`npm run dev` also serves `/api/contact` locally through a small Vite middleware
that runs the same handler as production. To actually deliver messages, create
`.env.local` from `.env.example` and fill in the Telegram values:

```bash
cp .env.example .env.local
```

Without them the form shows its error state and the terminal logs
`TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not set`.

To run exactly what Vercel runs (static build + serverless functions), use the
Vercel CLI instead:

```bash
npm i -g vercel
vercel link
vercel env pull .env.local
vercel dev
```

## Build

```bash
npm run build
npm run preview
```

## Environment variables

| Name | Where | Purpose |
| --- | --- | --- |
| `TELEGRAM_BOT_TOKEN` | Vercel → Settings → Environment Variables (Production, Preview, Development) | Bot that delivers contact messages |
| `TELEGRAM_CHAT_ID` | same | Chat that receives them |

These are **server-only**. Never prefix them with `VITE_`: Vite inlines every
`VITE_*` variable into the public JavaScript bundle.

## Contact API

`POST /api/contact` with JSON `{ name, company, contact, message, website, lang }`.

- `name` 2–80 chars, `contact` an email or `@telegram_username` (3–120),
  `company` optional (≤120), `message` 10–2000, `lang` one of `uz | ru | en`.
- `website` is a honeypot: when filled, the API answers `200` and sends nothing.
- More than 5 requests per IP in 10 minutes → `429`. The limiter is in-memory,
  so on serverless it is best effort (per warm instance).
- Responses: `{ ok: true }` or `{ ok: false, error: "validation" | "rate_limit" | "server" }`.
  Telegram errors are only logged on the server.
