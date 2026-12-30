import { Link, useRouterState } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'

/** A small floating quote button on phones, so the next step is always one tap away. */
export function MobileQuoteBar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  if (pathname.startsWith('/get-a-quote')) return null
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:hidden">
      <Link
        to="/get-a-quote"
        className="pointer-events-auto flex h-13 items-center justify-between rounded-full bg-primary px-6 py-3.5 text-[0.78rem] font-bold tracking-[0.14em] text-primary-foreground uppercase shadow-[0_12px_32px_-12px_rgba(0,0,0,0.5)]"
      >
        Get a free quote
        <ArrowRight aria-hidden className="size-4" />
      </Link>
    </div>
  )
}
