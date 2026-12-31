import { site } from '@/config/site'

/**
 * Returns the image path as-is. Images are served directly from public/img
 * by Cloudflare Pages (previously resized via the Netlify Image CDN, which
 * does not exist on Cloudflare). The width/height arguments are kept so
 * call sites do not change; CSS object-fit handles the crop.
 */
export function img(src: string, _width?: number, _opts: { h?: number; q?: number } = {}) {
  return src
}

/** Previously a responsive srcset; now the single original file. */
export function srcSet(src: string, _widths?: number[], _ratio?: number) {
  return src
}

/** Per-page <head> tags: unique title, description, canonical URL and social previews. */
export function pageHead({
  title,
  description,
  path,
  image = site.ogImage,
}: {
  title: string
  description: string
  path: string
  image?: string
}) {
  const url = `${site.url}${path === '/' ? '/' : path}`
  const imageUrl = image.startsWith('http') ? image : `${site.url}${image}`
  return {
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { property: 'og:image', content: imageUrl },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: 'Stella Amoo, founder of IamStellaAmoo' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: imageUrl },
    ],
    links: [{ rel: 'canonical', href: url }],
  }
}
