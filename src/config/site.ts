/**
 * ONE PLACE TO EDIT THE WEBSITE'S DETAILS
 * ---------------------------------------
 * Contact details, social links, the website address and analytics IDs all
 * live here. Change a value, redeploy, and every page updates.
 */

export const site = {
  brand: 'IamStellaAmoo',
  displayName: 'I Am Stella Amoo',
  founder: 'Stella Amoo',
  tagline: 'Your Website Should Do More Than Exist. It Should Work for Your Business.',
  positioning: 'Digital Marketing, Website Solutions and Business Automation',
  statement: 'Helping businesses build, improve, market and manage their digital presence.',

  /**
   * The live website address, with no slash at the end. Used for canonical
   * links, social sharing previews and structured data.
   * TODO: change to 'https://www.iamstellaamoo.com' once that domain is
   * connected to this site (and update public/sitemap.xml + robots.txt).
   * Until then the domain shows a parking page, so linking to it would break
   * sharing previews and search listings.
   */
  url: 'https://iamstellaamoo-website.netlify.app',

  /** Default image shown when a page is shared on social media. */
  ogImage: '/img/og-image.jpg',

  /**
   * Contact details. If email or whatsapp is left empty (''), the website
   * points visitors to the contact form instead.
   * phone:    shown to visitors exactly as written here
   * whatsapp: full international number, digits only
   */
  email: 'hello@iamstellaamoo.com',
  phone: '+234 701 445 8561',
  whatsapp: '2347014458561',

  /** Stella's portfolio on Canva, linked from the Portfolio page and footer. */
  portfolioUrl: 'https://iamstellaaamoo.my.canva.site/',
} as const

export type SocialKey =
  | 'linkedin'
  | 'instagram'
  | 'facebook'
  | 'tiktok'
  | 'youtube'
  | 'pinterest'
  | 'x'
  | 'threads'
  | 'linktree'
  | 'fiverr'
  | 'upwork'

export type SocialLink = {
  key: SocialKey
  label: string
  /** Replace with the real profile URL. */
  url: string
  /** Set to false once `url` points at Stella's real profile. */
  placeholder: boolean
}

/**
 * Social and freelance profiles.
 * Entries with placeholder: true have no real link yet and are hidden from the
 * website. To show one, paste the real link and set placeholder: false.
 */
export const socials: SocialLink[] = [
  { key: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/i-am-stella-amoo/', placeholder: false },
  { key: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/iamstellaamoo', placeholder: false },
  { key: 'facebook', label: 'Facebook', url: 'https://web.facebook.com/iamstellaamoo/', placeholder: false },
  { key: 'tiktok', label: 'TikTok', url: 'https://www.tiktok.com/@iamstellaamoo', placeholder: false },
  { key: 'threads', label: 'Threads', url: 'https://www.threads.com/@iamstellaamoo', placeholder: false },
  { key: 'x', label: 'X (Twitter)', url: 'https://x.com/iamstellaamoo', placeholder: false },
  { key: 'pinterest', label: 'Pinterest', url: 'https://www.pinterest.com/iamstellaamoo/', placeholder: false },
  { key: 'linktree', label: 'Linktree', url: 'https://linktr.ee/iamstellaamoo', placeholder: false },
  { key: 'youtube', label: 'YouTube', url: '', placeholder: true },
  { key: 'fiverr', label: 'Fiverr', url: '', placeholder: true },
  { key: 'upwork', label: 'Upwork', url: '', placeholder: true },
]

/** Only the profiles with a real link. */
export const activeSocials = socials.filter((s) => !s.placeholder)

export function getSocial(key: SocialKey) {
  return socials.find((s) => s.key === key)!
}

/**
 * Analytics and tracking. Leave empty to keep the scripts switched off.
 * Nothing loads until an ID is added, so visitors get no extra scripts.
 */
export const analytics = {
  /** Google Analytics 4 Measurement ID, e.g. 'G-XXXXXXXXXX' */
  ga4Id: '',
  /** Google Tag Manager container ID, e.g. 'GTM-XXXXXXX' */
  gtmId: '',
  /** Meta (Facebook) Pixel ID, e.g. '123456789012345' */
  metaPixelId: '',
  /** Google Search Console HTML-tag verification code (the content="..." value) */
  searchConsoleVerification: '',
}

export function emailHref() {
  return site.email ? `mailto:${site.email}` : null
}

export function phoneHref() {
  return site.phone ? `tel:${site.phone.replace(/[^\d+]/g, '')}` : null
}

export function whatsappHref() {
  return site.whatsapp ? `https://wa.me/${site.whatsapp.replace(/\D/g, '')}` : null
}

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/faqs', label: 'FAQs' },
] as const
