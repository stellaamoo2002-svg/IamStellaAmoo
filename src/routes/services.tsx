import { createFileRoute, Link } from '@tanstack/react-router'
import { Check, Info } from 'lucide-react'
import { ButtonLink, Eyebrow, PageHeader, QuoteCta } from '@/components/site/ui'
import { getSocial } from '@/config/site'
import { services } from '@/content/services'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/services')({
  head: () =>
    pageHead({
      title: 'Services | Website Design, SEO, HubSpot CRM & Automation | IamStellaAmoo',
      description:
        'Website design and maintenance, SEO, social media, lead generation, HubSpot CRM, email marketing, AI chatbots, booking and payments, analytics and customer retention, explained simply.',
      path: '/services',
    }),
  component: Services,
})

function Services() {
  const fiverr = getSocial('fiverr')
  const upwork = getSocial('upwork')
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Digital Solutions That Help Your Business Grow."
        intro={
          <p>
            Every service below explains what it is, the problem it solves and what you actually receive. If a word
            sounds technical, there’s a plain-English note to explain it.
          </p>
        }
      >
        <ButtonLink to="/get-a-quote" arrow>
          Get a free quote
        </ButtonLink>
        <ButtonLink to="/get-a-quote" search={{ type: 'custom' }} variant="outline">
          Request a custom offer
        </ButtonLink>
      </PageHeader>

      <div className="container-page grid gap-12 py-14 md:py-20 lg:grid-cols-12">
        {/* Side index */}
        <aside className="hidden lg:col-span-3 lg:block">
          <nav aria-label="Service categories" className="sticky top-28">
            <p className="text-xs font-bold tracking-[0.2em] text-muted-foreground uppercase">On this page</p>
            <ol className="mt-5 space-y-1 border-l border-border">
              {services.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="-ml-px block border-l border-transparent py-1.5 pl-4 text-[0.92rem] text-muted-foreground transition-colors hover:border-brand hover:text-foreground"
                  >
                    <span className="mr-2 font-display italic">{String(i + 1).padStart(2, '0')}</span>
                    {s.title}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#not-sure"
                  className="-ml-px block border-l border-transparent py-1.5 pl-4 text-[0.92rem] text-muted-foreground transition-colors hover:border-brand hover:text-foreground"
                >
                  Not sure what you need?
                </a>
              </li>
            </ol>
          </nav>
        </aside>

        {/* Mobile quick links */}
        <nav aria-label="Jump to a service" className="-mx-5 overflow-x-auto px-5 lg:hidden">
          <ul className="flex w-max gap-2">
            {services.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="block rounded-full border border-border px-4 py-2 text-sm whitespace-nowrap">
                  {s.shortTitle}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-6 lg:col-span-9">
          {services.map((s, i) => {
            const Icon = s.icon
            return (
              <section
                key={s.id}
                id={s.id}
                aria-labelledby={`${s.id}-title`}
                className="reveal scroll-mt-28 rounded-[1.5rem] border border-border bg-background p-6 sm:p-9"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                      <Icon aria-hidden className="size-5" strokeWidth={1.6} />
                    </span>
                    <span className="text-xs font-bold tracking-[0.2em] text-muted-foreground">
                      CATEGORY {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                </div>
                <h2 id={`${s.id}-title`} className="mt-6 text-[2.1rem] sm:text-5xl">
                  {s.title}
                </h2>
                <p className="mt-4 max-w-3xl text-lg leading-relaxed text-foreground/85">{s.explanation}</p>

                <div className="mt-8 grid gap-6 md:grid-cols-2">
                  <div className="rounded-2xl bg-secondary p-6">
                    <h3 className="font-sans text-xs font-bold tracking-[0.2em] text-brand uppercase">
                      The problem it solves
                    </h3>
                    <p className="mt-3 leading-relaxed">{s.problem}</p>
                  </div>
                  <div className="rounded-2xl border border-border p-6">
                    <h3 className="font-sans text-xs font-bold tracking-[0.2em] text-brand uppercase">What you receive</h3>
                    <ul className="mt-3 space-y-2.5">
                      {s.receives.map((r) => (
                        <li key={r} className="flex gap-2.5 leading-snug">
                          <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-brand" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8">
                  <h3 className="font-sans text-xs font-bold tracking-[0.2em] text-muted-foreground uppercase">
                    Included in this service
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {s.includes.map((x) => (
                      <li key={x} className="rounded-full border border-border px-3.5 py-1.5 text-sm">
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>

                {s.jargon && (
                  <p className="mt-6 flex gap-3 rounded-xl border border-dashed border-border p-4 text-[0.95rem] leading-relaxed text-muted-foreground">
                    <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-foreground" />
                    <span>
                      <strong className="font-semibold text-foreground">{s.jargon.term}:</strong> {s.jargon.meaning}
                    </span>
                  </p>
                )}

                <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-border pt-6">
                  <ButtonLink to="/get-a-quote" search={{ service: s.id }} arrow>
                    Request this service
                  </ButtonLink>
                  <Link
                    to="/faqs"
                    className="text-sm font-semibold text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                  >
                    Have a question? Read the FAQs
                  </Link>
                </div>
              </section>
            )
          })}

          {/* CUSTOM PROJECT */}
          <section
            id="not-sure"
            aria-labelledby="not-sure-title"
            className="reveal scroll-mt-28 rounded-[1.5rem] bg-primary p-7 text-primary-foreground sm:p-10"
          >
            <p className="eyebrow !text-[oklch(0.8_0.07_40)]">Custom project</p>
            <h2 id="not-sure-title" className="mt-5 text-4xl text-white sm:text-5xl">
              Not Sure What Your Business Needs?
            </h2>
            <div className="mt-5 max-w-2xl space-y-4 text-lg leading-relaxed text-white/80">
              <p>
                That’s completely normal. You don’t need to know the right technical words. Just tell me what is
                going wrong, or what you wish was easier, in your own words.
              </p>
              <p>
                I’ll look at your situation and send you a custom offer that combines the services that fit, and
                nothing you don’t need.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink to="/get-a-quote" search={{ type: 'custom' }} variant="light" arrow>
                Request a custom offer
              </ButtonLink>
              {/* Fiverr and Upwork buttons appear once real profile links are set in src/config/site.ts */}
              {!fiverr.placeholder && (
              <a
                href={fiverr.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center rounded-full border border-white/30 px-6 text-[0.78rem] font-bold tracking-[0.14em] text-white uppercase transition-colors hover:border-white hover:bg-white/10"
              >
                Hire me on Fiverr
              </a>
              )}
              {!upwork.placeholder && (
              <a
                href={upwork.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center rounded-full border border-white/30 px-6 text-[0.78rem] font-bold tracking-[0.14em] text-white uppercase transition-colors hover:border-white hover:bg-white/10"
              >
                Hire me on Upwork
              </a>
              )}
            </div>
          </section>
        </div>
      </div>

      <section className="bg-background pb-4">
        <div className="container-page">
          <Eyebrow className="reveal">Good to know</Eyebrow>
          <p className="reveal mt-4 max-w-3xl text-muted-foreground">
            HubSpot is the CRM platform I work with. I focus on one platform so I can set it up properly and support
            you well.
          </p>
        </div>
      </section>

      <QuoteCta />
    </>
  )
}
