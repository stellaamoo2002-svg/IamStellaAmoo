import { Link } from '@tanstack/react-router'
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, Paperclip, X } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { CUSTOM_PROJECT_ID, CUSTOM_PROJECT_LABEL, services } from '@/content/services'
import { buttonClass } from '@/components/site/ui'
import { trackConversion } from '@/lib/tracking'
import { cn } from '@/lib/utils'
import { describe, Field, FieldsetTitle, inputClass, submitToNetlify } from './fields'

const MAX_FILE_MB = 5
const ALLOWED_FILE = /\.(pdf|docx?|pptx?|xlsx?|txt|png|jpe?g|webp)$/i

const platforms = [
  'Squarespace',
  'WordPress',
  'Wix',
  'Shopify',
  'Webflow',
  'An AI website builder',
  'Custom-built',
  'Other',
  'I’m not sure',
]
const budgets = [
  'Under $300',
  '$300 – $750',
  '$750 – $1,500',
  '$1,500 – $3,000',
  '$3,000 – $6,000',
  'Over $6,000',
  'I’m not sure yet',
]
const sources = [
  'Google search',
  'AI assistant (e.g. ChatGPT)',
  'Instagram',
  'Facebook',
  'LinkedIn',
  'TikTok',
  'YouTube',
  'Pinterest',
  'X (Twitter)',
  'Fiverr',
  'Upwork',
  'Squarespace Circle',
  'A friend or referral',
  'Other',
]

const serviceOptions = [
  ...services.map((s) => ({ id: s.id, label: s.shortTitle })),
  { id: CUSTOM_PROJECT_ID, label: CUSTOM_PROJECT_LABEL },
]

type Errors = Partial<Record<string, string>>
type Status = 'idle' | 'pending' | 'success' | 'error'

export function QuoteForm({ initialService, custom }: { initialService?: string; custom?: boolean }) {
  const formRef = useRef<HTMLFormElement>(null)
  const topRef = useRef<HTMLDivElement>(null)
  const [selected, setSelected] = useState<string[]>(() => {
    const init: string[] = []
    if (initialService && serviceOptions.some((o) => o.id === initialService)) init.push(initialService)
    if (custom) init.push(CUSTOM_PROJECT_ID)
    return init
  })
  const [hasWebsite, setHasWebsite] = useState<'' | 'Yes' | 'No'>('')
  const [fileName, setFileName] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [submittedName, setSubmittedName] = useState('')

  // Keep the preselected service in sync if the visitor follows another "Request this service" link.
  useEffect(() => {
    setSelected((prev) => {
      const next = new Set(prev)
      if (initialService && serviceOptions.some((o) => o.id === initialService)) next.add(initialService)
      if (custom) next.add(CUSTOM_PROJECT_ID)
      return [...next]
    })
  }, [initialService, custom])

  const isCustom = selected.includes(CUSTOM_PROJECT_ID)

  function toggle(id: string) {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
    setErrors((e) => ({ ...e, services: undefined }))
    if (status === 'error') setStatus('idle')
  }

  function validate(fd: FormData): Errors {
    const e: Errors = {}
    const v = (k: string) => String(fd.get(k) ?? '').trim()
    if (v('full_name').length < 2) e.full_name = 'Please enter your full name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('email'))) e.email = 'Please enter a valid email address, like name@example.com.'
    const wa = v('whatsapp')
    if (wa && !/^\+?[\d\s()-]{7,20}$/.test(wa)) e.whatsapp = 'Please enter the number with your country code, e.g. +234 801 234 5678.'
    if (v('country').length < 2) e.country = 'Please tell me which country you are in.'
    if (selected.length === 0) e.services = 'Please choose at least one service, or “Custom project”.'
    if (!hasWebsite) e.has_website = 'Please choose Yes or No.'
    const url = v('website_url')
    if (hasWebsite === 'Yes' && url && !/^(https?:\/\/)?[\w-]+(\.[\w-]+)+([/?#].*)?$/i.test(url))
      e.website_url = 'Please enter a website address, like www.yourbusiness.com.'
    if (v('business_description').length < 10) e.business_description = 'Please describe your business in a sentence or two.'
    if (v('problem').length < 10) e.problem = 'Please tell me a little about the problem you are facing.'
    if (v('goals').length < 5) e.goals = 'Please tell me what you would like to achieve.'
    if (isCustom && v('custom_project_details').length < 10)
      e.custom_project_details = 'Please describe your custom project in a few words.'
    const file = fd.get('attachment')
    if (file instanceof File && file.size > 0) {
      if (file.size > MAX_FILE_MB * 1024 * 1024) e.attachment = `Please choose a file smaller than ${MAX_FILE_MB} MB.`
      else if (!ALLOWED_FILE.test(file.name)) e.attachment = 'Please upload a PDF, Word, PowerPoint, Excel, text or image file.'
    }
    if (!fd.get('privacy_consent')) e.privacy_consent = 'Please confirm you agree so I can reply to you.'
    return e
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'pending') return
    const form = event.currentTarget
    const fd = new FormData(form)
    const found = validate(fd)
    setErrors(found)
    const firstKey = Object.keys(found)[0]
    if (firstKey) {
      const el = form.querySelector<HTMLElement>(`[name="${firstKey}"]`) ?? form.querySelector<HTMLElement>(`[data-field="${firstKey}"] input`)
      el?.focus()
      return
    }

    // Build the exact body Netlify expects: one "services" field, and no empty file.
    fd.delete('service_option')
    fd.set(
      'services',
      selected.map((id) => serviceOptions.find((o) => o.id === id)?.label ?? id).join(', '),
    )
    fd.set('request_type', isCustom ? 'Custom offer' : 'Quote request')
    const file = fd.get('attachment')
    if (!(file instanceof File) || file.size === 0) fd.delete('attachment')

    setStatus('pending')
    try {
      await submitToNetlify(fd)
      setSubmittedName(String(fd.get('full_name')).trim().split(/\s+/)[0] ?? '')
      setStatus('success')
      trackConversion('generate_lead')
      form.reset()
      setSelected([])
      setHasWebsite('')
      setFileName('')
      requestAnimationFrame(() => topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div ref={topRef} role="status" className="scroll-mt-28 rounded-[1.75rem] border border-border bg-background p-8 text-center sm:p-14">
        <span className="mx-auto inline-flex size-16 items-center justify-center rounded-full bg-brand-soft text-brand">
          <CheckCircle2 aria-hidden className="size-8" strokeWidth={1.5} />
        </span>
        <h2 className="mt-7 text-4xl sm:text-5xl">Thank you{submittedName ? `, ${submittedName}` : ''}!</h2>
        <p className="mx-auto mt-4 max-w-lg text-lg leading-relaxed text-muted-foreground">
          Your request has been received. I’ll read it carefully and get back to you by email
          (or WhatsApp, if you shared your number) with the next steps.
        </p>
        <p className="mx-auto mt-3 max-w-lg text-sm text-muted-foreground">
          If you don’t hear from me within a few working days, please check your spam folder.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/portfolio" className={buttonClass('primary')}>
            Browse my portfolio
          </Link>
          <button type="button" onClick={() => setStatus('idle')} className={buttonClass('outline')}>
            Send another request
          </button>
        </div>
      </div>
    )
  }

  const pending = status === 'pending'

  return (
    <div ref={topRef} className="scroll-mt-28">
      <form
        ref={formRef}
        name="quote-request"
        method="POST"
        action="/forms.html"
        encType="multipart/form-data"
        data-netlify="true"
        netlify-honeypot="bot-field"
        noValidate
        onSubmit={onSubmit}
        onChange={() => status === 'error' && setStatus('idle')}
        className="rounded-[1.75rem] border border-border bg-background p-5 sm:p-10"
      >
        <input type="hidden" name="form-name" value="quote-request" />
        <input type="hidden" name="subject" value="New quote request from IamStellaAmoo.com (%{submissionId})" />
        <input type="hidden" name="request_type" value={isCustom ? 'Custom offer' : 'Quote request'} />
        <input type="hidden" name="services" value="" />
        <p className="hidden" aria-hidden>
          <label>
            Leave this empty: <input name="bot-field" tabIndex={-1} autoComplete="off" />
          </label>
        </p>

        <fieldset disabled={pending} className="space-y-12">
          {/* PERSONAL DETAILS */}
          <fieldset>
            <FieldsetTitle step="1" title="Personal details" text="So I know who I’m talking to and how to reply." />
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="full_name" label="Full name" required error={errors.full_name}>
                <input id="full_name" name="full_name" autoComplete="name" maxLength={120} required className={inputClass} {...describe('full_name', errors.full_name)} />
              </Field>
              <Field id="business_name" label="Business name">
                <input id="business_name" name="business_name" autoComplete="organization" maxLength={160} className={inputClass} />
              </Field>
              <Field id="email" label="Email address" required error={errors.email}>
                <input id="email" name="email" type="email" autoComplete="email" maxLength={254} required className={inputClass} {...describe('email', errors.email)} />
              </Field>
              <Field id="whatsapp" label="WhatsApp number" hint="Include your country code, e.g. +234." error={errors.whatsapp}>
                <input id="whatsapp" name="whatsapp" type="tel" autoComplete="tel" inputMode="tel" maxLength={24} className={inputClass} {...describe('whatsapp', errors.whatsapp, true)} />
              </Field>
              <Field id="country" label="Country" required error={errors.country} className="sm:col-span-2">
                <input id="country" name="country" autoComplete="country-name" maxLength={80} required className={inputClass} {...describe('country', errors.country)} />
              </Field>
            </div>
          </fieldset>

          {/* PROJECT DETAILS */}
          <fieldset>
            <FieldsetTitle step="2" title="Project details" text="Tell me what’s happening and where you’d like to be." />

            <fieldset data-field="services" aria-describedby={errors.services ? 'services-error' : undefined}>
              <legend className="mb-3 text-[0.92rem] font-semibold">
                Which services do you need? <span className="text-brand" aria-hidden>*</span>
                <span className="ml-1.5 text-xs font-normal text-muted-foreground">Choose one or more</span>
              </legend>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {serviceOptions.map((o) => {
                  const checked = selected.includes(o.id)
                  return (
                    <label
                      key={o.id}
                      className={cn(
                        'flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-[0.95rem] transition-colors has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-ring/30',
                        checked ? 'border-foreground bg-secondary' : 'border-input hover:border-foreground/40',
                        o.id === CUSTOM_PROJECT_ID && 'sm:col-span-2',
                      )}
                    >
                      <input
                        type="checkbox"
                        name="service_option"
                        value={o.id}
                        checked={checked}
                        onChange={() => toggle(o.id)}
                        className="size-4 shrink-0 accent-[var(--primary)]"
                      />
                      {o.label}
                    </label>
                  )
                })}
              </div>
              {errors.services && (
                <p id="services-error" className="mt-2 text-sm font-medium text-destructive">
                  {errors.services}
                </p>
              )}
            </fieldset>

            {isCustom && (
              <Field
                id="custom_project_details"
                label="Describe your custom project"
                required
                hint="No technical words needed. Just explain what you’d like help with."
                error={errors.custom_project_details}
                className="mt-6"
              >
                <textarea
                  id="custom_project_details"
                  name="custom_project_details"
                  rows={4}
                  maxLength={3000}
                  className={inputClass}
                  {...describe('custom_project_details', errors.custom_project_details, true)}
                />
              </Field>
            )}

            <fieldset className="mt-8" data-field="has_website" aria-describedby={errors.has_website ? 'has_website-error' : undefined}>
              <legend className="mb-3 text-[0.92rem] font-semibold">
                Do you currently have a website? <span className="text-brand" aria-hidden>*</span>
              </legend>
              <div className="flex gap-2.5">
                {(['Yes', 'No'] as const).map((opt) => (
                  <label
                    key={opt}
                    className={cn(
                      'flex min-w-28 cursor-pointer items-center gap-3 rounded-xl border px-5 py-3 transition-colors has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-ring/30',
                      hasWebsite === opt ? 'border-foreground bg-secondary' : 'border-input hover:border-foreground/40',
                    )}
                  >
                    <input
                      type="radio"
                      name="has_website"
                      value={opt}
                      checked={hasWebsite === opt}
                      onChange={() => {
                        setHasWebsite(opt)
                        setErrors((e) => ({ ...e, has_website: undefined }))
                      }}
                      className="size-4 accent-[var(--primary)]"
                    />
                    {opt}
                  </label>
                ))}
              </div>
              {errors.has_website && (
                <p id="has_website-error" className="mt-2 text-sm font-medium text-destructive">
                  {errors.has_website}
                </p>
              )}
            </fieldset>

            {hasWebsite === 'Yes' && (
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <Field id="website_url" label="Website URL" error={errors.website_url}>
                  <input id="website_url" name="website_url" type="url" inputMode="url" placeholder="www.yourbusiness.com" maxLength={300} className={inputClass} {...describe('website_url', errors.website_url)} />
                </Field>
                <Field id="website_platform" label="Current website platform">
                  <select id="website_platform" name="website_platform" defaultValue="" className={inputClass}>
                    <option value="">Choose a platform</option>
                    {platforms.map((p) => (
                      <option key={p}>{p}</option>
                    ))}
                  </select>
                </Field>
              </div>
            )}

            <div className="mt-8 grid gap-5">
              <Field id="business_description" label="Describe your business" required hint="What do you sell or offer, and who are your customers?" error={errors.business_description}>
                <textarea id="business_description" name="business_description" rows={3} maxLength={3000} required className={inputClass} {...describe('business_description', errors.business_description, true)} />
              </Field>
              <Field id="problem" label="What problem are you experiencing?" required hint="For example: “People visit my website but nobody contacts me.”" error={errors.problem}>
                <textarea id="problem" name="problem" rows={4} maxLength={3000} required className={inputClass} {...describe('problem', errors.problem, true)} />
              </Field>
              <Field id="goals" label="What would you like to achieve?" required hint="For example: “More enquiries” or “A website I can update myself.”" error={errors.goals}>
                <textarea id="goals" name="goals" rows={3} maxLength={3000} required className={inputClass} {...describe('goals', errors.goals, true)} />
              </Field>
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <Field id="budget" label="Estimated project budget (USD)" hint="A rough idea helps me suggest the right options.">
                <select id="budget" name="budget" defaultValue="" className={inputClass} aria-describedby="budget-hint">
                  <option value="">Choose a range</option>
                  {budgets.map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
              </Field>
              <Field id="start_date" label="Preferred project start date">
                <input id="start_date" name="start_date" type="date" className={inputClass} />
              </Field>
            </div>
          </fieldset>

          {/* ADDITIONAL DETAILS */}
          <fieldset>
            <FieldsetTitle step="3" title="Additional details" text="Anything else that helps me understand your project." />
            <div className="grid gap-5">
              <Field
                id="attachment"
                label="Upload a file"
                hint={`Screenshots, a brief or documents. PDF, Word, PowerPoint, Excel, text or image, up to ${MAX_FILE_MB} MB.`}
                error={errors.attachment}
              >
                <div className="relative">
                  <input
                    id="attachment"
                    name="attachment"
                    type="file"
                    accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt,.png,.jpg,.jpeg,.webp"
                    onChange={(e) => {
                      setFileName(e.currentTarget.files?.[0]?.name ?? '')
                      setErrors((er) => ({ ...er, attachment: undefined }))
                    }}
                    className="peer absolute inset-0 z-10 cursor-pointer opacity-0"
                    {...describe('attachment', errors.attachment, true)}
                  />
                  <div
                    className={cn(
                      'flex items-center gap-3 rounded-xl border border-dashed px-4 py-4 transition-colors peer-hover:border-foreground/50 peer-focus-visible:ring-[3px] peer-focus-visible:ring-ring/30',
                      errors.attachment ? 'border-destructive' : 'border-input',
                    )}
                  >
                    <Paperclip aria-hidden className="size-5 shrink-0 text-muted-foreground" />
                    <span className="min-w-0 flex-1 truncate text-[0.95rem]">
                      {fileName || <span className="text-muted-foreground">Choose a file, or drag it here</span>}
                    </span>
                    {fileName && (
                      <button
                        type="button"
                        className="relative z-20 inline-flex size-8 items-center justify-center rounded-full hover:bg-secondary"
                        aria-label="Remove file"
                        onClick={() => {
                          const input = formRef.current?.querySelector<HTMLInputElement>('#attachment')
                          if (input) input.value = ''
                          setFileName('')
                        }}
                      >
                        <X aria-hidden className="size-4" />
                      </button>
                    )}
                  </div>
                </div>
              </Field>

              <Field id="referral_source" label="How did you find me?">
                <select id="referral_source" name="referral_source" defaultValue="" className={inputClass}>
                  <option value="">Choose an option</option>
                  {sources.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </Field>

              <Field id="comments" label="Additional comments">
                <textarea id="comments" name="comments" rows={3} maxLength={3000} className={inputClass} />
              </Field>

              <div data-field="privacy_consent">
                <label className="flex cursor-pointer items-start gap-3 text-[0.95rem] leading-relaxed">
                  <input
                    type="checkbox"
                    name="privacy_consent"
                    value="Agreed"
                    className="mt-1 size-4 shrink-0 accent-[var(--primary)]"
                    aria-invalid={errors.privacy_consent ? true : undefined}
                    aria-describedby={errors.privacy_consent ? 'privacy_consent-error' : undefined}
                    onChange={() => setErrors((e) => ({ ...e, privacy_consent: undefined }))}
                  />
                  <span>
                    I agree that IamStellaAmoo may store these details to reply to my request, as explained in the{' '}
                    <Link to="/privacy" className="font-semibold underline underline-offset-4 hover:text-brand">
                      privacy policy
                    </Link>
                    . <span className="text-brand" aria-hidden>*</span>
                  </span>
                </label>
                {errors.privacy_consent && (
                  <p id="privacy_consent-error" className="mt-1.5 text-sm font-medium text-destructive">
                    {errors.privacy_consent}
                  </p>
                )}
              </div>
            </div>
          </fieldset>

          {Object.values(errors).some(Boolean) && (
            <p role="alert" className="flex items-start gap-2.5 rounded-xl bg-destructive/8 px-4 py-3 text-[0.95rem] text-destructive">
              <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0" />
              A few details need your attention. Please check the highlighted fields above.
            </p>
          )}
          {status === 'error' && (
            <p role="alert" className="flex items-start gap-2.5 rounded-xl bg-destructive/8 px-4 py-3 text-[0.95rem] text-destructive">
              <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0" />
              Sorry, your request could not be sent just now. Your answers are still here, so please try again in a
              moment. If the problem continues, use the quick message form below.
            </p>
          )}

          <div className="flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">
              Fields marked <span className="text-brand">*</span> are required. Your details are sent securely.
            </p>
            <button type="submit" className={buttonClass('primary', false, 'w-full sm:w-auto')}>
              {pending ? (
                <>
                  <Loader2 aria-hidden className="size-4 animate-spin" /> Sending…
                </>
              ) : (
                <>
                  Submit my request <ArrowRight aria-hidden className="size-4" />
                </>
              )}
            </button>
          </div>
        </fieldset>
      </form>
    </div>
  )
}
