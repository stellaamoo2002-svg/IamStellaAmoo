import { Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** Shared button styles so every call-to-action looks the same. */
export const btn = {
  base: 'btn-sheen group inline-flex items-center justify-center gap-2 rounded-full text-[0.78rem] font-bold uppercase tracking-[0.14em] transition-[background-color,color,border-color,box-shadow,transform] duration-200 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40 active:translate-y-px motion-reduce:transition-none disabled:pointer-events-none disabled:opacity-60',
  size: 'h-12 px-6 sm:px-7',
  sizeSm: 'h-10 px-5',
  primary: 'bg-primary text-primary-foreground hover:bg-brand shadow-[0_1px_0_rgba(0,0,0,0.04)]',
  outline: 'border border-foreground/20 bg-background text-foreground hover:border-foreground hover:bg-secondary',
  light: 'bg-background text-foreground hover:bg-brand-soft',
  ghostLight: 'border border-white/30 text-white hover:border-white hover:bg-white/10',
}

type Variant = 'primary' | 'outline' | 'light' | 'ghostLight'

export function buttonClass(variant: Variant = 'primary', small = false, className?: string) {
  return cn(btn.base, small ? btn.sizeSm : btn.size, btn[variant], className)
}

export function ButtonLink({
  variant = 'primary',
  small,
  arrow,
  className,
  children,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant; small?: boolean; arrow?: boolean; children: ReactNode }) {
  return (
    <Link data-magnetic className={buttonClass(variant, small, className)} {...props}>
      {children}
      {arrow && (
        <ArrowRight
          aria-hidden
          className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
        />
      )}
    </Link>
  )
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn('eyebrow', className)}>{children}</p>
}

/** Standard page header used at the top of inner pages. */
export function PageHeader({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  children?: ReactNode
}) {
  return (
    <header className="border-b border-border bg-background">
      <div className="container-page pt-14 pb-14 md:pt-24 md:pb-20">
        <Eyebrow className="intro">{eyebrow}</Eyebrow>
        <h1 data-split className="intro intro-2 mt-6 max-w-4xl text-[2.75rem] sm:text-6xl md:text-7xl">{title}</h1>
        {intro && (
          <div className="intro intro-3 mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            {intro}
          </div>
        )}
        {children && <div className="intro intro-4 mt-9 flex flex-wrap gap-3">{children}</div>}
      </div>
    </header>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  className,
}: {
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
  align?: 'left' | 'center'
  className?: string
}) {
  return (
    <div className={cn('reveal max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && <Eyebrow className={align === 'center' ? 'justify-center' : undefined}>{eyebrow}</Eyebrow>}
      <h2 data-split className="mt-5 text-4xl sm:text-5xl md:text-[3.5rem]">{title}</h2>
      {intro && <div className="mt-5 text-lg leading-relaxed text-muted-foreground">{intro}</div>}
    </div>
  )
}

/** The closing call-to-action band used at the bottom of most pages. */
export function QuoteCta({
  title = 'Let’s Make Your Online Business Work Better.',
  text = 'Tell me what is happening with your website, marketing or business systems. I will review it and suggest a clear next step.',
}: {
  title?: string
  text?: string
}) {
  return (
    <section className="section bg-background" aria-labelledby="cta-title">
      <div className="container-page">
        <div className="reveal relative overflow-hidden rounded-[1.75rem] bg-primary px-6 py-14 text-primary-foreground sm:px-12 md:px-16 md:py-20">
          <div aria-hidden className="spin-slow pointer-events-none absolute -right-24 -top-24 size-80 rounded-full border border-dashed border-white/15" />
          <div aria-hidden className="pulse-ring pointer-events-none absolute -right-8 -top-8 size-48 rounded-full border border-white/10" />
          <p className="eyebrow !text-[oklch(0.78_0.08_16)]">Ready when you are</p>
          <h2 id="cta-title" className="mt-5 max-w-3xl text-4xl text-white sm:text-5xl md:text-6xl">
            {title}
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">{text}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink to="/get-a-quote" variant="light" arrow>
              Get a free quote
            </ButtonLink>
            <ButtonLink to="/get-a-quote" search={{ type: 'custom' }} variant="ghostLight">
              Request a custom offer
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}
