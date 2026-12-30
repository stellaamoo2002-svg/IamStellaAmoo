import { createFileRoute } from '@tanstack/react-router'
import { IconBrandWhatsapp, IconMail, IconPhone } from '@tabler/icons-react'
import { Clock, FileText, MessageSquareText, ShieldCheck } from 'lucide-react'
import { ContactForm } from '@/components/forms/ContactForm'
import { QuoteForm } from '@/components/forms/QuoteForm'
import { Eyebrow } from '@/components/site/ui'
import { emailHref, getSocial, phoneHref, site, whatsappHref } from '@/config/site'
import { img, pageHead } from '@/lib/seo'

type QuoteSearch = { service?: string; type?: 'custom' }

export const Route = createFileRoute('/get-a-quote')({
  validateSearch: (search: Record<string, unknown>): QuoteSearch => ({
    service: typeof search.service === 'string' && /^[a-z-]{2,40}$/.test(search.service) ? search.service : undefined,
    type: search.type === 'custom' ? 'custom' : undefined,
  }),
  head: () =>
    pageHead({
      title: 'Get a Quote | Tell Me About Your Project | IamStellaAmoo',
      description:
        'Request a free quote or a custom offer from Stella Amoo for website design, SEO, social media, HubSpot CRM, email marketing, automation and more.',
      path: '/get-a-quote',
    }),
  component: GetAQuote,
})

const steps = [
  { icon: FileText, title: 'You share the details', text: 'Fill in the form below. It takes about five minutes.' },
  { icon: MessageSquareText, title: 'I review your request', text: 'I read it carefully and may ask a few questions.' },
  { icon: Clock, title: 'You get a clear quote', text: 'I send a simple proposal with what’s included, the timeline and the price.' },
]

function GetAQuote() {
  const { service, type } = Route.useSearch()
  const email = emailHref()
  const phone = phoneHref()
  const whatsapp = whatsappHref()
  const fiverr = getSocial('fiverr')
  const upwork = getSocial('upwork')

  return (
    <>
      <header className="border-b border-border bg-background">
        <div className="container-page grid gap-10 pt-12 pb-14 md:pt-20 md:pb-16 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Eyebrow className="intro">{type === 'custom' ? 'Request a custom offer' : 'Get a quote'}</Eyebrow>
            <h1 className="intro intro-2 mt-6 text-[2.9rem] sm:text-6xl md:text-7xl">Tell Me About Your Project.</h1>
            <p className="intro intro-3 mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              Tell me what you need help with, what problem you’re experiencing and what you want to achieve. I’ll
              review your request and get back to you.
            </p>
          </div>
          <div className="intro intro-4 flex items-end gap-4 lg:col-span-4 lg:justify-end">
            <img
              src={img('/img/stella-amoo-red-knit.jpg', 160, { h: 160 })}
              srcSet={`${img('/img/stella-amoo-red-knit.jpg', 160, { h: 160 })} 1x, ${img('/img/stella-amoo-red-knit.jpg', 320, { h: 320 })} 2x`}
              alt="Stella Amoo"
              width={80}
              height={80}
              className="size-20 rounded-full object-cover"
            />
            <p className="max-w-[14rem] text-sm leading-relaxed text-muted-foreground">
              Every request is read personally by me, {site.founder}.
            </p>
          </div>
        </div>
      </header>

      <div className="bg-secondary">
        <div className="container-page grid gap-10 py-12 md:py-16 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <QuoteForm initialService={service} custom={type === 'custom'} />
          </div>

          <aside className="space-y-5 lg:col-span-4">
            <div className="rounded-2xl border border-border bg-background p-6 lg:sticky lg:top-28">
              <h2 className="text-2xl">What happens next?</h2>
              <ol className="mt-5 space-y-5">
                {steps.map((s, i) => {
                  const Icon = s.icon
                  return (
                    <li key={s.title} className="flex gap-4">
                      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                        <Icon aria-hidden className="size-[1.1rem]" strokeWidth={1.6} />
                      </span>
                      <div>
                        <p className="font-semibold">
                          <span className="sr-only">Step {i + 1}: </span>
                          {s.title}
                        </p>
                        <p className="mt-0.5 text-[0.95rem] text-muted-foreground">{s.text}</p>
                      </div>
                    </li>
                  )
                })}
              </ol>
              <div className="mt-6 flex gap-3 rounded-xl bg-secondary p-4 text-sm leading-relaxed text-muted-foreground">
                <ShieldCheck aria-hidden className="mt-0.5 size-4 shrink-0 text-foreground" />
                Your details are sent securely, protected from spam and used only to reply to your request.
              </div>
              {(!fiverr.placeholder || !upwork.placeholder) && (
                <div className="mt-6 border-t border-border pt-5 text-sm">
                  <p className="font-semibold">Prefer a freelance platform?</p>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                    {!fiverr.placeholder && (
                      <a href={fiverr.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-brand">
                        Hire me on Fiverr
                      </a>
                    )}
                    {!upwork.placeholder && (
                      <a href={upwork.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-brand">
                        Hire me on Upwork
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>

      {/* CONTACT */}
      <section id="contact" className="section scroll-mt-20 bg-background" aria-labelledby="contact-title">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>Contact</Eyebrow>
            <h2 id="contact-title" className="mt-5 text-4xl sm:text-5xl">
              Just want to ask a question?
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Not ready for a full quote? Send a quick message and I’ll reply as soon as I can.
            </p>
            {(email || phone || whatsapp) && (
              <ul className="mt-8 space-y-3">
                {email && (
                  <li>
                    <a href={email} className="inline-flex items-center gap-3 text-lg hover:text-brand">
                      <IconMail aria-hidden stroke={1.6} className="size-5" /> {site.email}
                    </a>
                  </li>
                )}
                {phone && (
                  <li>
                    <a href={phone} className="inline-flex items-center gap-3 text-lg hover:text-brand">
                      <IconPhone aria-hidden stroke={1.6} className="size-5" /> {site.phone}
                    </a>
                  </li>
                )}
                {whatsapp && (
                  <li>
                    <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-lg hover:text-brand">
                      <IconBrandWhatsapp aria-hidden stroke={1.6} className="size-5" /> Chat on WhatsApp
                    </a>
                  </li>
                )}
              </ul>
            )}
          </div>
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}
