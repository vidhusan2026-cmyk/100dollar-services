# 100 Dollar Services

A fast, static marketing website for **100 Dollar Services** — an emerging, online-first digital services company. Built with React, TypeScript, Vite, Tailwind CSS, React Router and Lucide icons.

The site is content-driven, fully responsive, and designed to run on free static hosting (Netlify, Vercel, GitHub Pages, Cloudflare Pages). It has no backend, database, paid API, payment gateway or tracking, and it never pretends to send messages it cannot send.

---

## Quick start

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev        # local dev server
npm run typecheck  # TypeScript check only
npm run build      # type check + production build into dist/
npm run preview    # preview the production build
```

---

## Project structure

```
src/
  config/site.ts        Business details, email, social links, mailto/Telegram/WhatsApp helpers
  data/services.ts      6 categories, 30 services, search and filtering helpers
  data/portfolio.ts     Clearly labelled self-initiated demo concepts
  data/team.ts          Team section content (roles only, no invented people)
  data/faqs.ts          FAQ content
  data/process.ts       Enquiry / delivery process steps
  components/           Reusable UI, layout, forms, SEO and portfolio components
  pages/                Route-level pages
  lib/                  Small utilities (clipboard, enquiry summary, icons, class names)
  index.css             Tailwind theme + base styles
  overrides.css         Dialog / drawer / motion details
public/                 favicon, manifest, robots.txt, sitemap.xml, OG image, SPA rewrites
```

Routes:

| Path | Page |
| --- | --- |
| `/` | Home |
| `/services` | All services with search, category filter and subcategory navigation |
| `/services/:category` | Category page with subcategory anchors |
| `/services/:category/:service` | Service detail + enquiry form |
| `/portfolio` | Portfolio (demo concepts, filterable) |
| `/about` | About, approach, team, values |
| `/contact` | Contact details, enquiry form, feedback/complaint/suggestion form |
| `/faq` | FAQ accordion |
| `/search` | Search results for `?q=` |
| `/privacy`, `/terms` | Legal pages |
| `*` | Friendly 404 |

---

## Configuration

Everything business-specific lives in **`src/config/site.ts`**.

```ts
export const site = {
  name: '100 Dollar Services',
  shortName: '100 Dollar',
  url: 'https://100dollarservices.com',   // change to the real domain before launch
  email: 'vidhushan2026@gmail.com',
  location: 'Online-first · Working with clients worldwide',
  telegramUsername: '',                   // e.g. 'yourhandle' (no @)
  whatsappNumber: '',                     // e.g. '+15551234567'
  teamSize: 'approximately 30',
}
```

### Telegram and WhatsApp

`telegramUsername` and `whatsappNumber` are intentionally **empty** so the site never invents a handle or phone number.

* With a value set, buttons link directly to that account (`t.me/handle`, `wa.me/number`).
* With the value empty, buttons open the official Telegram / WhatsApp share composer with a pre-filled message, so the visitor can choose the recipient.

Set the real values when the accounts exist. No other file needs to change.

### Email

All email links use `vidhushan2026@gmail.com` via the helpers in `src/config/site.ts` (`mailtoLink`, `gmailComposeLink`). Update the address in one place.

---

## Content editing

### Services

`src/data/services.ts` is the single source of truth. Each category has a slug, title, summary, icon and a list of services. Each service has:

* `slug`, `name`, `tagline`
* `summary`, `includes[]`, `outcomes[]`, `bestFor[]`
* `timeline`, `engagement`, `subcategory`
* optional `related[]`

Search, category filtering, counts, breadcrumbs, sitemap entries and related-service links all derive from this file. Adding a service automatically adds its route, search result and sitemap entry (regenerate the sitemap, see below).

### Portfolio

`src/data/portfolio.ts` currently contains **six self-initiated demo concepts**. They are labelled as concepts in the UI, use CSS/SVG mockups, and contain no client names, logos, metrics or testimonials.

To add real work, add an object with real details and set `image` (and `imageAlt`) to a file in `public/`. Cards with an `image` render the image; cards without one render the generated mockup. Add a `liveUrl` to link to a live project.

Do not add invented clients, partnerships, reviews or results.

### Team

`src/data/team.ts` describes roles and disciplines for a team of approximately 30, without inventing named individuals or credentials. Replace or extend it when real team profiles are available.

### FAQs, process, legal pages

Edit `src/data/faqs.ts`, `src/data/process.ts`, and `src/components/LegalPage.tsx` / the privacy and terms pages. Review legal copy with a qualified professional before launch.

---

## Forms and contact behaviour

There is **no backend**. Forms do not claim to send anything.

* `EnquiryForm` validates the fields, builds a plain-text order summary, and offers:
  * **Copy order summary** — copies the summary to the clipboard
  * **Email** — opens `mailto:`
  * **Gmail** — opens the Gmail compose window
  * **Telegram** and **WhatsApp** — open the configured account or the official share composer
* `ContactForm` supports General enquiry, Feedback, Complaint, Suggestion and Project enquiry, with the same honest draft-and-send actions.
* Validation is inline and friendly; success and error states are explicit.

If you later add a form service (Formspree, Netlify Forms, etc.), keep the existing copy/download fallback so the site still works without JavaScript-enabled third parties.

---

## SEO and metadata

* Per-page titles, descriptions, canonicals and Open Graph/Twitter tags via `src/components/Seo.tsx`.
* `Organization` JSON-LD in `index.html`; `BreadcrumbList` JSON-LD on inner pages.
* `public/robots.txt`, `public/sitemap.xml`, `public/site.webmanifest`, `public/favicon.svg`, `public/og-cover.png` (1200×630).
* Update `site.url` **and** the absolute URLs in `public/robots.txt` and `public/sitemap.xml` if the domain changes. Regenerate the sitemap after adding services or pages.

---

## Deployment

The build output is a static `dist/` folder. Client-side routing needs an SPA fallback to `index.html`.

### Netlify

`public/_redirects` already contains:

```
/*  /index.html  200
```

Set **Build command** `npm run build` and **Publish directory** `dist`.

### Vercel

`vercel.json` rewrites all paths to `index.html`. Import the repo and deploy; the Vite preset is detected automatically.

### Cloudflare Pages

Build command `npm run build`, output directory `dist`. Add a `_redirects` file (already in `public/`) or a catch-all rewrite.

### GitHub Pages

GitHub Pages does not support SPA rewrites. Either:

* use a hash router, or
* publish with a 404.html copy of `index.html` (the app handles unknown paths with a friendly 404), and set the correct `base` in `vite.config.ts` for a project subpath.

---

## Accessibility and performance notes

* Skip link, semantic landmarks, visible focus styles, labelled controls, `aria-expanded` accordions, keyboard-navigable search dialog, focus handling in the mobile drawer.
* Decorative portfolio mockups are `aria-hidden`; all meaningful text is real text.
* Fonts are self-hosted through Fontsource; there are no third-party scripts, analytics or trackers.
* Images are lazy-loaded; route-level code splitting keeps the first load small.
* Tested at 390 px, tablet and desktop widths with no horizontal overflow.

---

## Before launch checklist

1. Set the real domain in `src/config/site.ts`, `public/robots.txt` and `public/sitemap.xml`.
2. Set `telegramUsername` and `whatsappNumber` when the accounts exist.
3. Replace or extend the demo portfolio with real, clearly attributed work.
4. Review privacy and terms copy.
5. Run `npm run build` and test the deployed URL, including a deep link such as `/services/design-branding`.
