# IamStellaAmoo

Personal brand and digital solutions website for Stella Amoo: websites, SEO, HubSpot CRM, email marketing and automation.

## Tech
TanStack Start (React 19), Tailwind CSS 4, prerendered static HTML for Cloudflare Pages. Quote + contact forms POST to `/api/contact` (a Pages Function that emails via Resend; spam honeypot, file upload). Images served from `public/img/`.

## Run locally
```bash
pnpm install
pnpm dev   # forms only send where /api/contact runs (Cloudflare Pages, with RESEND_API_KEY/CONTACT_TO/MAIL_FROM set)
```

## Editing content
- Contact details, social links, analytics IDs: `src/config/site.ts`
- Services: `src/content/services.ts` · Portfolio: `src/content/portfolio.ts` · FAQs: `src/content/faqs.ts`
- Photos and logo: `public/img/` (`logo.png` for light backgrounds, `logo-light.png` for dark)

## Roadmap
- Connect www.iamstellaamoo.com, then update `url` in `src/config/site.ts`, `public/sitemap.xml` and `public/robots.txt`
- Add YouTube, Fiverr and Upwork links (hidden until set)
- Add GA4 / GTM / Meta Pixel / Search Console IDs
- Replace demo projects with real client work
- Optional: forward enquiries into HubSpot CRM
