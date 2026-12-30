import { site } from '@/config/site'

/** Builds an optimised image URL through the Netlify Image CDN. */
export function img(src: string, width: number, opts: { h?: number; q?: number } = {}) {
  const params = new URLSearchParams({ url: src, w: String(width), fm: 'webp', q: String(opts.q ?? 78) })
  if (opts.h) {
    params.set('h', String(opts.h))
    params.set('fit', 'cover')
    params.set('position', 'top')
  }
  return `/.netlify/images?${params.toString()}`
}

/** A responsive srcset for an image at several widths. */
export function srcSet(src: string, widths: number[], ratio?: number) {
  return widths
    .map((w) => `${img(src, w, ratio ? { h: Math.round(w * ratio) } : {})} ${w}w`)
    .join(', ')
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
