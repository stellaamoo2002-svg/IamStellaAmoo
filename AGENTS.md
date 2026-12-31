# AGENTS.md

IamStellaAmoo personal-brand site. TanStack Start + Tailwind 4, prerendered to static HTML for Cloudflare Pages (Netlify is the pre-cutover fallback).

## Structure
- `src/routes/` — pages: `/`, `/about`, `/services`, `/portfolio`, `/faqs`, `/get-a-quote` (with `#contact`), `/privacy`. `__root.tsx` holds header/footer, structured data, tracking scripts.
- `src/config/site.ts` — single source for contact details, socials (placeholder flag), analytics IDs, nav.
- `src/content/` — services, portfolio projects, FAQs as typed data. Pages render from these.
- `src/components/site/` — header, footer, shared buttons/headings/CTA. `components/portfolio/` — cards + illustrated covers. `components/forms/` — QuoteForm, ContactForm.
- `functions/api/contact.js` — Cloudflare Pages Function both forms POST to (`/api/contact`); it emails submissions via Resend using `RESEND_API_KEY`, `CONTACT_TO` and `MAIL_FROM` env vars. `public/forms.html`/`netlify.toml` are leftovers from Netlify, kept only until cutover.
- `public/sitemap.xml`, `robots.txt` — update if domain changes.

## Conventions / decisions
- Forms POST to `/api/contact` (Pages Function + Resend email, honeypot spam check). Do not reintroduce Netlify Forms.
- Images are served directly from `public/img/` via `img()`/`srcSet()` in `src/lib/seo.ts` (no Netlify Image CDN); each page sets head via `pageHead()`.
- Tracking scripts load only when IDs are set. Social links with `placeholder: true` (YouTube, Fiverr, Upwork) are hidden everywhere.
- Logo: `public/img/logo.png` (dark) / `logo-light.png` (footer). `site.url` is https://www.iamstellaamoo.com (Cloudflare Pages; root redirects to www).
- Accent colour is `--brand` (brick red); headings Cormorant Garamond, body Manrope.
- Never invent testimonials, clients or results; demo projects have `demo: true`.
