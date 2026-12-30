import { createFileRoute } from '@tanstack/react-router'
import { ArrowUpRight, FolderOpen } from 'lucide-react'
import { useState } from 'react'
import { buttonClass, ButtonLink, PageHeader, QuoteCta } from '@/components/site/ui'
import { ProjectCard } from '@/components/portfolio/ProjectCard'
import { site } from '@/config/site'
import { portfolioCategories, projects, type PortfolioCategory } from '@/content/portfolio'
import { pageHead } from '@/lib/seo'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/portfolio')({
  head: () =>
    pageHead({
      title: 'Work & Portfolio | IamStellaAmoo',
      description:
        'Website design, redesign, SEO, social media, HubSpot CRM, email marketing, automation and AI integration projects by Stella Amoo, including clearly labelled demo projects.',
      path: '/portfolio',
    }),
  component: Portfolio,
})

type Filter = 'All' | PortfolioCategory

function Portfolio() {
  const [filter, setFilter] = useState<Filter>('All')
  const visible = filter === 'All' ? projects : projects.filter((p) => p.category === filter)
  const filters: Filter[] = ['All', ...portfolioCategories]

  return (
    <>
      <PageHeader
        eyebrow="Work & portfolio"
        title="Work That Solves Real Business Problems."
        intro={
          <>
            <p>
              Each project shows the problem, the solution and the tools used. Projects marked{' '}
              <strong className="font-semibold text-foreground">Demo project</strong> are demonstrations of how I
              work. They are not real clients and do not claim any results.
            </p>
          </>
        }
      >
        <a href={site.portfolioUrl} target="_blank" rel="noopener noreferrer" className={buttonClass('primary')}>
          View my Canva portfolio
          <ArrowUpRight aria-hidden className="size-4" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </PageHeader>

      <section className="section !pt-12 bg-background" aria-labelledby="gallery-title">
        <div className="container-page">
          <h2 id="gallery-title" className="sr-only">
            Project gallery
          </h2>
          <div role="group" aria-label="Filter projects by category" className="-mx-5 overflow-x-auto px-5 pb-2">
            <ul className="flex w-max gap-2 lg:w-auto lg:flex-wrap">
              {filters.map((f) => {
                const count = f === 'All' ? projects.length : projects.filter((p) => p.category === f).length
                const active = filter === f
                return (
                  <li key={f}>
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFilter(f)}
                      className={cn(
                        'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40',
                        active
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-border bg-background hover:border-foreground/40',
                      )}
                    >
                      {f}
                      <span className={cn('text-xs', active ? 'text-primary-foreground/70' : 'text-muted-foreground')}>
                        {count}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>

          <p className="sr-only" aria-live="polite">
            Showing {visible.length} {visible.length === 1 ? 'project' : 'projects'}
            {filter === 'All' ? '' : ` in ${filter}`}
          </p>

          {visible.length > 0 ? (
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((p) => (
                <li key={p.slug}>
                  <ProjectCard project={p} headingLevel="h3" />
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-10 flex flex-col items-center rounded-2xl border border-dashed border-border px-6 py-16 text-center">
              <FolderOpen aria-hidden className="size-8 text-muted-foreground" strokeWidth={1.4} />
              <p className="mt-4 font-display text-2xl">Projects coming soon</p>
              <p className="mt-2 max-w-md text-muted-foreground">
                There are no projects in this category yet. If this is what you need, I’d be happy to talk about it.
              </p>
              <ButtonLink to="/get-a-quote" small className="mt-6">
                Get a quote
              </ButtonLink>
            </div>
          )}
        </div>
      </section>

      <section className="bg-secondary py-14" aria-labelledby="honest-title">
        <div className="container-page grid gap-6 md:grid-cols-12 md:items-center">
          <h2 id="honest-title" className="text-3xl sm:text-4xl md:col-span-5">
            A note on honesty
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground md:col-span-7">
            You won’t find made-up testimonials, invented client names or exaggerated numbers here. Real client
            projects and verified results will be added as they are completed and approved for sharing.
          </p>
        </div>
      </section>

      <QuoteCta title="Have a Project Like One of These?" text="Tell me about your business and the problem you want to solve. I’ll reply with a clear, simple plan." />
    </>
  )
}
