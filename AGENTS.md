# AGENTS.md

IamStellaAmoo personal-brand site. TanStack Start + Tailwind 4 on Netlify.

## Structure
- `src/routes/` — pages: `/`, `/about`, `/services`, `/portfolio`, `/faqs`, `/get-a-quote` (with `#contact`), `/privacy`. `__root.tsx` holds header/footer, structured data, tracking scripts.
- `src/config/site.ts` — single source for contact details, socials (placeholder flag), analytics IDs, nav.
- `src/content/` — services, portfolio projects, FAQs as typed data. Pages render from these.
- `src/components/site/` — header, footer, shared buttons/headings/CTA. `components/portfolio/` — cards + illustrated covers. `components/forms/` — QuoteForm, ContactForm.
- `public/forms.html` — Netlify Forms registration file; field names MUST match the React forms. Forms POST to `/forms.html`.
- `public/sitemap.xml`, `robots.txt` — update if domain changes.

## Conventions / decisions
- Forms use Netlify Forms (not Supabase) for storage, spam filtering and email notifications.
- Images go through `/.netlify/images` via `img()`/`srcSet()` in `src/lib/seo.ts`; each page sets head via `pageHead()`.
- Tracking scripts load only when IDs are set. Social links with `placeholder: true` (YouTube, Fiverr, Upwork) are hidden everywhere.
- Logo: `public/img/logo.png` (dark) / `logo-light.png` (footer). `site.url` stays on netlify.app until www.iamstellaamoo.com is connected.
- Accent colour is `--brand` (brick red); headings Cormorant Garamond, body Manrope.
- Never invent testimonials, clients or results; demo projects have `demo: true`.
