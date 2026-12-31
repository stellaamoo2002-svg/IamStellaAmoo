import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'

import { Toaster } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { NotFoundPage } from '@/components/error-pages'
import { SiteHeader } from '@/components/site/SiteHeader'
import { SiteFooter } from '@/components/site/SiteFooter'
import { MobileQuoteBar } from '@/components/site/MobileQuoteBar'
import { Motion } from '@/components/site/Motion'
import { analytics, site } from '@/config/site'
import { structuredData, trackingScripts } from '@/lib/tracking'

import '../styles.css'

const siteTitle = 'IamStellaAmoo | Websites, SEO, HubSpot CRM & Business Automation'
const siteDescription =
  'Stella Amoo helps businesses build, improve, market and manage their digital presence: website design and maintenance, SEO, HubSpot CRM, email marketing and automation.'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
      { title: siteTitle },
      { name: 'description', content: siteDescription },
      { name: 'author', content: site.founder },
      { name: 'theme-color', content: '#ffffff' },
      { property: 'og:site_name', content: site.displayName },
      { property: 'og:title', content: siteTitle },
      { property: 'og:description', content: siteDescription },
      { property: 'og:type', content: 'website' },
      { property: 'og:locale', content: 'en_GB' },
      { property: 'og:image', content: `${site.url}${site.ogImage}` },
      { name: 'twitter:card', content: 'summary_large_image' },
      ...(analytics.searchConsoleVerification
        ? [{ name: 'google-site-verification', content: analytics.searchConsoleVerification }]
        : []),
    ],
    links: [
      { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
      { rel: 'icon', href: '/favicon.png', type: 'image/png', sizes: '192x192' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Manrope:wght@400;500;600;700&display=swap',
      },
      { rel: 'sitemap', type: 'application/xml', href: '/sitemap.xml' },
    ],
    scripts: [{ type: 'application/ld+json', children: structuredData() }, ...trackingScripts()],
  }),
  shellComponent: RootDocument,
  notFoundComponent: NotFoundPage,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <Motion />
        <TooltipProvider>
          <div className="flex min-h-screen flex-col">
            <SiteHeader />
            <main id="main" className="flex-1">
              {children}
            </main>
            <SiteFooter />
          </div>
          <MobileQuoteBar />
        </TooltipProvider>
        <Toaster />
        <Scripts />
      </body>
    </html>
  )
}
