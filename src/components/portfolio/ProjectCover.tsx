import type { CoverStyle, Project } from '@/content/portfolio'
import { img, srcSet } from '@/lib/seo'
import { cn } from '@/lib/utils'

/**
 * Shows the project's screenshot when one is set, otherwise a clean
 * illustrated cover built from simple shapes (no stock or AI imagery).
 */
export function ProjectCover({ project, className, sizes = '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw' }: { project: Project; className?: string; sizes?: string }) {
  if (project.image) {
    return (
      <div className={cn('aspect-[4/3] overflow-hidden bg-secondary', className)}>
        <img
          src={img(project.image, 800, { h: 600 })}
          srcSet={srcSet(project.image, [480, 800, 1200], 0.75)}
          sizes={sizes}
          alt={project.imageAlt ?? `Screenshot of ${project.title}`}
          loading="lazy"
          decoding="async"
          width={800}
          height={600}
          className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </div>
    )
  }
  return (
    <div
      role="img"
      aria-label={`Illustrated cover for the ${project.category} demo project: ${project.title}`}
      className={cn('relative aspect-[4/3] overflow-hidden bg-secondary', className)}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,var(--brand-soft),transparent_55%)]" />
      <div className="absolute inset-[9%] transition-transform duration-700 group-hover:-translate-y-1 motion-reduce:transition-none">
        <CoverArt style={project.cover} />
      </div>
    </div>
  )
}

const bar = 'rounded-full bg-foreground/10'

function Browser({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex size-full flex-col overflow-hidden rounded-xl border border-border bg-background shadow-[0_20px_40px_-28px_rgba(0,0,0,0.35)]">
      <div className="flex items-center gap-1.5 border-b border-border px-3 py-2">
        <span className="size-2 rounded-full bg-foreground/15" />
        <span className="size-2 rounded-full bg-foreground/15" />
        <span className="size-2 rounded-full bg-foreground/15" />
        <span className={cn(bar, 'ml-3 h-2 w-1/3')} />
      </div>
      <div className="relative flex-1 p-[6%]">{children}</div>
    </div>
  )
}

function CoverArt({ style }: { style: CoverStyle }) {
  switch (style) {
    case 'website':
      return (
        <Browser>
          <div className="grid h-full grid-cols-5 gap-[6%]">
            <div className="col-span-3 flex flex-col justify-center gap-2">
              <span className="h-2.5 w-4/5 rounded-full bg-foreground/70" />
              <span className="h-2.5 w-3/5 rounded-full bg-foreground/70" />
              <span className={cn(bar, 'mt-2 h-1.5 w-full')} />
              <span className={cn(bar, 'h-1.5 w-5/6')} />
              <span className="mt-3 h-4 w-2/5 rounded-full bg-brand" />
            </div>
            <div className="col-span-2 rounded-lg bg-brand-soft" />
          </div>
        </Browser>
      )
    case 'redesign':
      return (
        <div className="relative size-full">
          <div className="absolute top-0 left-0 h-[78%] w-[62%] opacity-60">
            <Browser>
              <div className="space-y-1.5">
                {Array.from({ length: 7 }).map((_, i) => (
                  <span key={i} className={cn(bar, 'block h-1.5')} style={{ width: `${95 - (i % 3) * 12}%` }} />
                ))}
              </div>
            </Browser>
          </div>
          <div className="absolute right-0 bottom-0 h-[78%] w-[62%]">
            <Browser>
              <div className="flex h-full flex-col justify-between">
                <span className="h-2.5 w-3/4 rounded-full bg-foreground/70" />
                <div className="grid grid-cols-3 gap-1.5">
                  <span className="aspect-square rounded-md bg-brand-soft" />
                  <span className="aspect-square rounded-md bg-secondary" />
                  <span className="aspect-square rounded-md bg-brand-soft" />
                </div>
                <span className="h-3.5 w-2/5 rounded-full bg-brand" />
              </div>
            </Browser>
          </div>
        </div>
      )
    case 'seo':
      return (
        <Browser>
          <div className="mb-[8%] flex h-5 items-center rounded-full border border-border px-2.5">
            <span className="size-2 rounded-full border border-foreground/40" />
            <span className={cn(bar, 'ml-2 h-1.5 w-1/2')} />
          </div>
          {[0, 1, 2].map((i) => (
            <div key={i} className={cn('mb-[6%] space-y-1 rounded-md p-1.5', i === 0 && 'bg-brand-soft')}>
              <span className={cn('block h-2 w-2/3 rounded-full', i === 0 ? 'bg-brand' : 'bg-foreground/25')} />
              <span className={cn(bar, 'block h-1.5 w-11/12')} />
            </div>
          ))}
        </Browser>
      )
    case 'social':
      return (
        <div className="flex size-full items-center justify-center gap-[6%]">
          <div className="flex h-full w-[46%] flex-col gap-1.5 rounded-[1.1rem] border border-border bg-background p-2.5 shadow-[0_20px_40px_-28px_rgba(0,0,0,0.35)]">
            <div className="flex items-center gap-1.5">
              <span className="size-4 rounded-full bg-brand" />
              <span className={cn(bar, 'h-1.5 w-1/2')} />
            </div>
            <div className="grid flex-1 grid-cols-3 gap-1">
              {Array.from({ length: 9 }).map((_, i) => (
                <span key={i} className={cn('rounded-[3px]', i % 4 === 0 ? 'bg-brand-soft' : i % 3 === 0 ? 'bg-foreground/20' : 'bg-secondary')} />
              ))}
            </div>
          </div>
          <div className="flex w-[34%] flex-col gap-2">
            {[70, 90, 55].map((w, i) => (
              <div key={i} className="rounded-lg border border-border bg-background p-2">
                <span className={cn(bar, 'block h-1.5')} style={{ width: `${w}%` }} />
              </div>
            ))}
          </div>
        </div>
      )
    case 'crm':
      return (
        <Browser>
          <div className="grid h-full grid-cols-4 gap-1.5">
            {[3, 2, 2, 1].map((n, col) => (
              <div key={col} className="flex flex-col gap-1.5 rounded-md bg-secondary p-1.5">
                <span className={cn('h-1.5 w-2/3 rounded-full', col === 3 ? 'bg-brand' : 'bg-foreground/30')} />
                {Array.from({ length: n }).map((_, i) => (
                  <span key={i} className="h-5 rounded-[4px] border border-border bg-background" />
                ))}
              </div>
            ))}
          </div>
        </Browser>
      )
    case 'email':
      return (
        <div className="relative size-full">
          {[2, 1, 0].map((i) => (
            <div
              key={i}
              className="absolute inset-x-[8%] rounded-xl border border-border bg-background p-3 shadow-[0_16px_32px_-24px_rgba(0,0,0,0.35)]"
              style={{ top: `${i * 12}%`, bottom: `${(2 - i) * 6}%`, transform: `scale(${1 - (2 - i) * 0.05})`, opacity: 1 - (2 - i) * 0.25 }}
            >
              {i === 2 && (
                <div className="flex h-full flex-col gap-1.5">
                  <span className="h-[30%] rounded-md bg-brand-soft" />
                  <span className="h-2 w-2/3 rounded-full bg-foreground/60" />
                  <span className={cn(bar, 'h-1.5 w-full')} />
                  <span className={cn(bar, 'h-1.5 w-4/5')} />
                  <span className="mt-auto h-3.5 w-1/3 rounded-full bg-brand" />
                </div>
              )}
            </div>
          ))}
        </div>
      )
    case 'automation':
      return (
        <div className="flex size-full flex-col items-center justify-between py-1">
          {['bg-foreground/70', 'bg-background', 'bg-background', 'bg-brand'].map((c, i, arr) => (
            <div key={i} className="flex w-full flex-col items-center">
              <div className={cn('flex h-7 w-[58%] items-center gap-2 rounded-lg border border-border px-2.5 shadow-[0_10px_24px_-20px_rgba(0,0,0,0.4)]', c)}>
                <span className={cn('size-2.5 rounded-full', i === 0 || i === 3 ? 'bg-white/80' : 'bg-brand')} />
                <span className={cn('h-1.5 w-1/2 rounded-full', i === 0 || i === 3 ? 'bg-white/60' : 'bg-foreground/15')} />
              </div>
              {i < arr.length - 1 && <span className="h-3 w-px bg-foreground/25" />}
            </div>
          ))}
        </div>
      )
    case 'ai':
      return (
        <div className="ml-auto flex size-full max-w-[78%] flex-col justify-end gap-2 rounded-2xl border border-border bg-background p-3 shadow-[0_20px_40px_-28px_rgba(0,0,0,0.35)]">
          <div className="flex items-center gap-1.5 border-b border-border pb-2">
            <span className="size-3.5 rounded-full bg-brand" />
            <span className={cn(bar, 'h-1.5 w-1/3')} />
          </div>
          <span className="h-5 w-3/4 rounded-xl rounded-bl-sm bg-secondary" />
          <span className="h-5 w-2/3 self-end rounded-xl rounded-br-sm bg-foreground/75" />
          <span className="h-8 w-4/5 rounded-xl rounded-bl-sm bg-secondary" />
          <span className="mt-1 h-5 rounded-full border border-border" />
        </div>
      )
  }
}
