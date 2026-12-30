import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link } from '@tanstack/react-router'
import { buttonClass } from '@/components/site/ui'
import { describe, Field, inputClass, submitToNetlify } from './fields'

type Status = 'idle' | 'pending' | 'success' | 'error'

/** A short "quick message" form for general questions. Stored by Netlify Forms as "contact". */
export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Partial<Record<string, string>>>({})

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'pending') return
    const form = event.currentTarget
    const fd = new FormData(form)
    const v = (k: string) => String(fd.get(k) ?? '').trim()
    const e: Partial<Record<string, string>> = {}
    if (v('name').length < 2) e.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('email'))) e.email = 'Please enter a valid email address.'
    if (v('message').length < 10) e.message = 'Please write a short message (at least a sentence).'
    if (!fd.get('privacy_consent')) e.privacy_consent = 'Please confirm you agree so I can reply to you.'
    setErrors(e)
    const first = Object.keys(e)[0]
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    const body = new URLSearchParams()
    fd.forEach((value, key) => body.append(key, String(value)))
    setStatus('pending')
    try {
      await submitToNetlify(body)
      form.reset()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div role="status" className="rounded-2xl border border-border bg-background p-8 text-center">
        <CheckCircle2 aria-hidden className="mx-auto size-10 text-brand" strokeWidth={1.5} />
        <p className="mt-4 font-display text-3xl">Message received. Thank you!</p>
        <p className="mt-2 text-muted-foreground">I’ll reply to you by email as soon as I can.</p>
        <button type="button" onClick={() => setStatus('idle')} className={buttonClass('outline', true, 'mt-6')}>
          Send another message
        </button>
      </div>
    )
  }

  const pending = status === 'pending'

  return (
    <form
      name="contact"
      method="POST"
      action="/forms.html"
      data-netlify="true"
      netlify-honeypot="bot-field"
      noValidate
      onSubmit={onSubmit}
      onChange={() => status === 'error' && setStatus('idle')}
      className="rounded-2xl border border-border bg-background p-5 sm:p-8"
    >
      <input type="hidden" name="form-name" value="contact" />
      <input type="hidden" name="subject" value="New message from IamStellaAmoo.com (%{submissionId})" />
      <p className="hidden" aria-hidden>
        <label>
          Leave this empty: <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <fieldset disabled={pending} className="grid gap-5">
        <legend className="sr-only">Send a quick message</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="contact-name" label="Your name" required error={errors.name}>
            <input id="contact-name" name="name" autoComplete="name" maxLength={120} required className={inputClass} {...describe('contact-name', errors.name)} />
          </Field>
          <Field id="contact-email" label="Email address" required error={errors.email}>
            <input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required className={inputClass} {...describe('contact-email', errors.email)} />
          </Field>
        </div>
        <Field id="contact-whatsapp" label="WhatsApp number">
          <input id="contact-whatsapp" name="whatsapp" type="tel" autoComplete="tel" maxLength={24} className={inputClass} />
        </Field>
        <Field id="contact-message" label="Your message" required error={errors.message}>
          <textarea id="contact-message" name="message" rows={4} maxLength={3000} required className={inputClass} {...describe('contact-message', errors.message)} />
        </Field>
        <div>
          <label className="flex cursor-pointer items-start gap-3 text-[0.95rem] leading-relaxed">
            <input
              type="checkbox"
              name="privacy_consent"
              value="Agreed"
              className="mt-1 size-4 shrink-0 accent-[var(--primary)]"
              aria-invalid={errors.privacy_consent ? true : undefined}
              aria-describedby={errors.privacy_consent ? 'contact-consent-error' : undefined}
            />
            <span>
              I agree that my details may be stored to reply to my message (see the{' '}
              <Link to="/privacy" className="font-semibold underline underline-offset-4 hover:text-brand">
                privacy policy
              </Link>
              ). <span className="text-brand" aria-hidden>*</span>
            </span>
          </label>
          {errors.privacy_consent && (
            <p id="contact-consent-error" className="mt-1.5 text-sm font-medium text-destructive">
              {errors.privacy_consent}
            </p>
          )}
        </div>
        {status === 'error' && (
          <p role="alert" className="flex items-start gap-2.5 rounded-xl bg-destructive/8 px-4 py-3 text-[0.95rem] text-destructive">
            <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0" />
            Sorry, your message could not be sent just now. Your words are still here; please try again shortly.
          </p>
        )}
        <button type="submit" className={buttonClass('primary', false, 'w-full sm:w-auto sm:justify-self-start')}>
          {pending ? (
            <>
              <Loader2 aria-hidden className="size-4 animate-spin" /> Sending…
            </>
          ) : (
            <>
              Send message <Send aria-hidden className="size-4" />
            </>
          )}
        </button>
      </fieldset>
    </form>
  )
}
