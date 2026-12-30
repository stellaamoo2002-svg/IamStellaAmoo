import { activeSocials, analytics, site } from '@/config/site'

/** Organization + Person structured data so search engines understand who runs the site. */
export function structuredData() {
  const realProfiles = activeSocials.map((s) => s.url)
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${site.url}/#organization`,
        name: site.brand,
        alternateName: site.displayName,
        url: site.url,
        logo: `${site.url}/img/logo.png`,
        slogan: site.tagline,
        description: site.statement,
        founder: { '@id': `${site.url}/#stella` },
        ...(site.email ? { email: site.email } : {}),
        ...(site.phone ? { telephone: site.phone } : {}),
        ...(realProfiles.length ? { sameAs: realProfiles } : {}),
      },
      {
        '@type': 'Person',
        '@id': `${site.url}/#stella`,
        name: site.founder,
        url: `${site.url}/about`,
        image: `${site.url}/img/stella-amoo-office.jpg`,
        jobTitle: 'Website, Digital Marketing and Automation Specialist',
        worksFor: { '@id': `${site.url}/#organization` },
        alumniOf: { '@type': 'CollegeOrUniversity', name: 'Obafemi Awolowo University' },
        knowsAbout: [
          'Website design',
          'Squarespace',
          'Search engine optimization',
          'HubSpot CRM',
          'Email marketing',
          'Marketing automation',
        ],
        ...(realProfiles.length ? { sameAs: realProfiles } : {}),
      },
      {
        '@type': 'WebSite',
        '@id': `${site.url}/#website`,
        url: site.url,
        name: site.displayName,
        publisher: { '@id': `${site.url}/#organization` },
      },
    ],
  }
  return JSON.stringify(data)
}

/**
 * Tracking scripts. Each one only loads when its ID is set in src/config/site.ts.
 * Returned as <script> entries for the root <head>.
 */
export function trackingScripts() {
  const scripts: { src?: string; async?: boolean; children?: string }[] = []
  const safe = (v: string) => v.replace(/[^A-Za-z0-9_-]/g, '')

  if (analytics.gtmId) {
    const id = safe(analytics.gtmId)
    scripts.push({
      children: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${id}');`,
    })
  }
  if (analytics.ga4Id) {
    const id = safe(analytics.ga4Id)
    scripts.push({ src: `https://www.googletagmanager.com/gtag/js?id=${id}`, async: true })
    scripts.push({
      children: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}');`,
    })
  }
  if (analytics.metaPixelId) {
    const id = safe(analytics.metaPixelId)
    scripts.push({
      children: `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${id}');fbq('track','PageView');`,
    })
  }
  return scripts
}

/** Fire a conversion event (used after a successful quote request). Safe when no tracking is set up. */
export function trackConversion(name: string) {
  if (typeof window === 'undefined') return
  const w = window as unknown as {
    gtag?: (...args: unknown[]) => void
    fbq?: (...args: unknown[]) => void
    dataLayer?: unknown[]
  }
  w.gtag?.('event', name)
  w.fbq?.('track', 'Lead')
  w.dataLayer?.push({ event: name })
}
