import {
  IconBrandFacebook,
  IconBrandFiverr,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconBrandLinktree,
  IconBrandPinterest,
  IconBrandThreads,
  IconBrandTiktok,
  IconBrandUpwork,
  IconBrandX,
  IconBrandYoutube,
} from '@tabler/icons-react'
import type { SocialKey, SocialLink } from '@/config/site'
import { cn } from '@/lib/utils'

const icons: Record<SocialKey, typeof IconBrandX> = {
  linkedin: IconBrandLinkedin,
  instagram: IconBrandInstagram,
  facebook: IconBrandFacebook,
  tiktok: IconBrandTiktok,
  youtube: IconBrandYoutube,
  pinterest: IconBrandPinterest,
  x: IconBrandX,
  threads: IconBrandThreads,
  linktree: IconBrandLinktree,
  fiverr: IconBrandFiverr,
  upwork: IconBrandUpwork,
}

export function SocialIcon({ social, className }: { social: SocialLink; className?: string }) {
  const Icon = icons[social.key]
  return (
    <a
      href={social.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${social.label} (opens in a new tab)`}
      title={social.label}
      className={cn(
        'inline-flex size-10 items-center justify-center rounded-full border border-white/15 text-white/75 transition-colors hover:border-white hover:text-white focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-white/40',
        className,
      )}
    >
      <Icon aria-hidden stroke={1.6} className="size-[1.15rem]" />
    </a>
  )
}
