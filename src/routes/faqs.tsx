import { createFileRoute } from '@tanstack/react-router'
import { MessageCircleQuestion } from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { ButtonLink, PageHeader } from '@/components/site/ui'
import { faqGroups } from '@/content/faqs'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/faqs')({
  head: () => {
    const base = pageHead({
      title: 'Frequently Asked Questions | IamStellaAmoo',
      description:
        'Simple answers about website design, maintenance, Squarespace, SEO, Google Business Profile, social media, HubSpot CRM, email marketing, automation, AI chatbots, bookings, payments, pricing and getting started.',
      path: '/faqs',
    })
    const faqLd = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqGroups.flatMap((g) =>
        g.items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      ),
    }
    return { ...base, scripts: [{ type: 'application/ld+json', children: JSON.stringify(faqLd) }] }
  },
  component: Faqs,
})

function Faqs() {
  return (
    <>
      <PageHeader
        eyebrow="FAQs"
        title="Frequently Asked Questions"
        intro={<p>Simple answers to the questions businesses ask me most. Can’t find yours? Just ask.</p>}
      />

      <div className="container-page grid gap-12 py-14 md:py-20 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <nav aria-label="FAQ topics" className="lg:sticky lg:top-28">
            <p className="text-xs font-bold tracking-[0.2em] text-muted-foreground uppercase">Topics</p>
            <ul className="mt-4 flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {faqGroups.map((g) => (
                <li key={g.id}>
                  <a
                    href={`#${g.id}`}
                    className="block rounded-full border border-border px-4 py-2 text-sm transition-colors hover:border-foreground lg:rounded-none lg:border-0 lg:border-l lg:px-4 lg:py-1.5 lg:text-muted-foreground lg:hover:border-brand lg:hover:text-foreground"
                  >
                    {g.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <div className="space-y-14 lg:col-span-9">
          {faqGroups.map((g) => (
            <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="scroll-mt-28">
              <h2 id={`${g.id}-title`} className="text-3xl sm:text-4xl">
                {g.title}
              </h2>
              <Accordion type="multiple" className="mt-6 rounded-2xl border border-border px-5 sm:px-7">
                {g.items.map((f, i) => (
                  <AccordionItem key={f.q} value={`${g.id}-${i}`}>
                    <AccordionTrigger className="py-5 text-base font-semibold hover:no-underline hover:text-brand sm:text-[1.05rem]">
                      {f.q}
                    </AccordionTrigger>
                    <AccordionContent className="pb-6 text-[1rem] leading-relaxed text-muted-foreground">
                      {f.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          ))}

          <section
            aria-labelledby="still-title"
            className="rounded-[1.5rem] bg-secondary p-7 sm:p-10"
          >
            <MessageCircleQuestion aria-hidden className="size-7 text-brand" strokeWidth={1.5} />
            <h2 id="still-title" className="mt-5 text-3xl sm:text-4xl">
              Still have a question?
            </h2>
            <p className="mt-3 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Send me a message and I’ll answer in plain English. Or, if you’re ready, tell me about your project.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <ButtonLink to="/get-a-quote" hash="contact" arrow>
                Contact me
              </ButtonLink>
              <ButtonLink to="/get-a-quote" variant="outline">
                Get a free quote
              </ButtonLink>
            </div>
          </section>
        </div>
      </div>
    </>
  )
}
