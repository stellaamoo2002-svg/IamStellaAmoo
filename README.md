# IamStellaAmoo

Personal brand and digital solutions website for Stella Amoo: websites, SEO, HubSpot CRM, email marketing and automation.

## Tech
TanStack Start (React 19), Tailwind CSS 4, Netlify Forms (quote + contact forms, spam honeypot, file upload), Netlify Image CDN.

## Run locally
```bash
pnpm install
netlify dev --port 8889   # forms and image CDN only work under netlify dev / on Netlify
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
