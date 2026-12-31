import { Link } from '@tanstack/react-router'
import { Menu } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { navLinks, site } from '@/config/site'
import { cn } from '@/lib/utils'
import { buttonClass } from './ui'

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      className={cn('inline-flex shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40', className)}
      aria-label={`${site.displayName}, home`}
    >
      <img src="/img/logo.png" alt="" width={341} height={239} className="h-16 w-auto lg:h-[4.5rem]" />
    </Link>
  )
}

const linkBase =
  'link-underline relative rounded-sm py-2 text-[0.92rem] font-medium text-foreground/75 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40'
const activeUnderline =
  'text-foreground after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-brand'

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full border-b bg-background/90 backdrop-blur-md transition-[border-color,box-shadow] duration-300',
        scrolled ? 'border-border shadow-[0_6px_24px_-18px_rgba(0,0,0,0.35)]' : 'border-transparent',
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <div className="container-page flex h-20 items-center lg:h-[5.75rem] justify-between gap-6">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={linkBase}
              activeProps={{ className: activeUnderline, 'aria-current': 'page' }}
              activeOptions={{ exact: true, includeHash: false }}
            >
              {l.label}
            </Link>
          ))}
          <Link to="/get-a-quote" hash="contact" className={linkBase}>
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/get-a-quote" className={buttonClass('primary', true, 'hidden sm:inline-flex')}>
            Get a quote
          </Link>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              className="inline-flex size-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40 lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="size-5" aria-hidden />
            </SheetTrigger>
            <SheetContent side="right" className="w-[min(88vw,22rem)] bg-background p-0">
              <div className="flex h-full flex-col px-6 pt-6 pb-8">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <SheetDescription className="sr-only">Main pages of the IamStellaAmoo website</SheetDescription>
                <Logo className="mb-8 self-start" />
                <nav aria-label="Mobile" className="flex flex-col">
                  {navLinks.map((l) => (
                    <Link
                      key={l.to}
                      to={l.to}
                      onClick={() => setOpen(false)}
                      className="border-b border-border py-4 font-display text-[1.7rem] leading-none text-foreground/80 transition-colors hover:text-foreground"
                      activeProps={{ className: '!text-foreground', 'aria-current': 'page' }}
                      activeOptions={{ exact: true, includeHash: false }}
                    >
                      {l.label}
                    </Link>
                  ))}
                  <Link
                    to="/get-a-quote"
                    hash="contact"
                    onClick={() => setOpen(false)}
                    className="border-b border-border py-4 font-display text-[1.7rem] leading-none text-foreground/80 transition-colors hover:text-foreground"
                  >
                    Contact
                  </Link>
                </nav>
                <div className="mt-auto flex flex-col gap-3 pt-10">
                  <Link to="/get-a-quote" onClick={() => setOpen(false)} className={buttonClass('primary')}>
                    Get a quote
                  </Link>
                  <Link
                    to="/get-a-quote"
                    search={{ type: 'custom' }}
                    onClick={() => setOpen(false)}
                    className={buttonClass('outline')}
                  >
                    Request a custom offer
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
