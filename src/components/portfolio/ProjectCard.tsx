import { ArrowUpRight, Check, ExternalLink } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import type { Project } from '@/content/portfolio'
import { buttonClass } from '@/components/site/ui'
import { ProjectCover } from './ProjectCover'

export function DemoBadge() {
  return (
    <span className="inline-flex items-center rounded-full border border-brand/30 bg-background/95 px-2.5 py-1 text-[0.65rem] font-bold tracking-[0.16em] text-brand uppercase">
      Demo project
    </span>
  )
}

export function ProjectCard({ project, headingLevel = 'h3' }: { project: Project; headingLevel?: 'h2' | 'h3' }) {
  const Heading = headingLevel
  return (
    <Dialog>
      <article data-tilt className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-foreground/25 hover:shadow-[0_24px_48px_-32px_rgba(0,0,0,0.35)] motion-reduce:transition-none">
        <div className="relative">
          <ProjectCover project={project} />
          {project.demo && (
            <div className="absolute top-3 left-3">
              <DemoBadge />
            </div>
          )}
        </div>
        <div className="flex flex-1 flex-col p-6">
          <p className="text-xs font-bold tracking-[0.16em] text-muted-foreground uppercase">{project.category}</p>
          <Heading className="mt-3 text-[1.7rem] leading-tight">{project.title}</Heading>
          <p className="mt-3 line-clamp-3 text-[0.95rem] leading-relaxed text-muted-foreground">{project.description}</p>
          <DialogTrigger className="mt-6 inline-flex items-center gap-1.5 self-start rounded-sm border-b border-foreground/30 pb-0.5 text-sm font-semibold transition-colors after:absolute after:inset-0 after:content-[''] hover:border-brand hover:text-brand focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40">
            View project details
            <ArrowUpRight aria-hidden className="size-4" />
          </DialogTrigger>
        </div>
      </article>

      <DialogContent className="max-h-[90vh] overflow-y-auto p-0 sm:max-w-2xl">
        <div className="relative">
          <ProjectCover project={project} className="aspect-[16/8]" sizes="(min-width: 640px) 672px, 100vw" />
          {project.demo && (
            <div className="absolute top-4 left-4">
              <DemoBadge />
            </div>
          )}
        </div>
        <div className="p-6 sm:p-8">
          <p className="text-xs font-bold tracking-[0.16em] text-muted-foreground uppercase">{project.category}</p>
          <DialogTitle className="mt-2 font-display text-3xl font-medium sm:text-4xl">{project.title}</DialogTitle>
          <DialogDescription className="mt-3 text-base leading-relaxed text-muted-foreground">
            {project.description}
          </DialogDescription>
          {project.demo && (
            <p className="mt-4 rounded-lg bg-secondary px-4 py-3 text-sm text-muted-foreground">
              This is a demonstration project. It shows the kind of work I do and how I approach a problem. It is
              not a real client and has no claimed results.
            </p>
          )}
          <dl className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <dt className="eyebrow">The problem</dt>
              <dd className="mt-2 leading-relaxed">{project.problem}</dd>
            </div>
            <div>
              <dt className="eyebrow">The solution</dt>
              <dd className="mt-2 leading-relaxed">{project.solution}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="eyebrow">Tools used</dt>
              <dd className="mt-3 flex flex-wrap gap-2">
                {project.tools.map((t) => (
                  <span key={t} className="rounded-full border border-border px-3 py-1 text-sm">
                    {t}
                  </span>
                ))}
              </dd>
            </div>
            {project.results && project.results.length > 0 && (
              <div className="sm:col-span-2">
                <dt className="eyebrow">Verified results</dt>
                <dd className="mt-3">
                  <ul className="space-y-2">
                    {project.results.map((r) => (
                      <li key={r} className="flex gap-2">
                        <Check aria-hidden className="mt-1 size-4 shrink-0 text-brand" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            )}
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/get-a-quote" className={buttonClass('primary', true)}>
              Start a similar project
            </Link>
            {project.link && (
              <a href={project.link} target="_blank" rel="noopener noreferrer" className={buttonClass('outline', true)}>
                Visit project <ExternalLink aria-hidden className="size-4" />
              </a>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
