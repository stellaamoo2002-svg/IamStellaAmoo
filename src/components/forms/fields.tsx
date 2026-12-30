import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export const inputClass =
  'block w-full rounded-xl border border-input bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/70 transition-[border-color,box-shadow] outline-none focus:border-foreground/60 focus:ring-[3px] focus:ring-ring/25 aria-[invalid=true]:border-destructive aria-[invalid=true]:ring-destructive/15 disabled:opacity-60'

export function Field({
  id,
  label,
  required,
  hint,
  error,
  children,
  className,
}: {
  id: string
  label: ReactNode
  required?: boolean
  hint?: ReactNode
  error?: string
  children: ReactNode
  className?: string
}) {
  return (
    <div className={cn('flex flex-col', className)}>
      <label htmlFor={id} className="mb-2 text-[0.92rem] font-semibold">
        {label}
        {required ? (
          <span className="ml-1 text-brand" aria-hidden>
            *
          </span>
        ) : (
          <span className="ml-1.5 text-xs font-normal text-muted-foreground">(optional)</span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-muted-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

/** aria props that link an input to its hint or error text. */
export function describe(id: string, error?: string, hasHint?: boolean) {
  return {
    'aria-invalid': error ? (true as const) : undefined,
    'aria-describedby': error ? `${id}-error` : hasHint ? `${id}-hint` : undefined,
  }
}

export function FieldsetTitle({ step, title, text }: { step: string; title: string; text?: string }) {
  return (
    <div className="mb-7 flex items-start gap-4">
      <span className="mt-1 inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-primary font-display text-lg text-primary-foreground italic">
        {step}
      </span>
      <div>
        <legend className="font-display text-3xl leading-tight">{title}</legend>
        {text && <p className="mt-1 text-muted-foreground">{text}</p>}
      </div>
    </div>
  )
}

/**
 * Sends a form to Netlify Forms. Netlify stores the submission, filters spam
 * and sends the email notification. Throws if the submission was not accepted.
 */
export async function submitToNetlify(body: FormData | URLSearchParams) {
  const isFiles = body instanceof FormData
  const response = await fetch('/forms.html', {
    method: 'POST',
    // For file uploads the browser must set the multipart boundary itself.
    headers: isFiles ? undefined : { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: isFiles ? body : body.toString(),
    signal: AbortSignal.timeout(30000),
  })
  if (!response.ok) throw new Error('Submission failed')
  // Without Netlify form handling (e.g. a plain local preview), the static file comes back unchanged.
  const text = await response.text()
  if (/\bdata-netlify\s*=/i.test(text)) throw new Error('Form handling is unavailable')
}
