import { createFileRoute, Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { ButtonLink, Eyebrow, QuoteCta, SectionHeading } from '@/components/site/ui'
import { ProjectCard } from '@/components/portfolio/ProjectCard'
import { services } from '@/content/services'
import { projects } from '@/content/portfolio'
import { img, pageHead, srcSet } from '@/lib/seo'

export const Route = createFileRoute('/')({
  head: () =>
    pageHead({
      title: 'IamStellaAmoo | Your Website Should Do More Than Exist',
      description:
        'Stella Amoo helps businesses build, improve, market and manage their online presence, from website design and SEO to HubSpot CRM, email marketing and automation.',
      path: '/',
    }),
  component: Home,
})

const PORTRAIT = '/img/stella-amoo-office.jpg'
const FOUNDER = '/img/stella-amoo-white-shirt-gold-jewelry.jpg'

const struggles = [
  { title: 'No enquiries', text: 'People visit, look around and leave without getting in touch.' },
  { title: 'Hard to find on Google', text: 'Customers search for what you offer, but your business does not appear.' },
  { title: 'Difficult to maintain', text: 'Updates are confusing, so the website slowly goes out of date.' },
  { title: 'Leads get lost', text: 'Enquiries arrive in emails and chats, and some are never followed up.' },
  { title: 'Visitors don’t become customers', text: 'There is no clear next step, so interest fades away.' },
]

const aiIssues = ['Errors and broken pages', 'Weak SEO', 'Security concerns', 'Forms that don’t send', 'Technical problems']

const stages = [
  { name: 'Build', text: 'Create a professional website that clearly explains what you do.' },
  { name: 'Get Found', text: 'Improve your online visibility on Google and beyond.' },
  { name: 'Get Enquiries', text: 'Add landing pages and forms that turn visitors into leads.' },
  { name: 'Manage Leads', text: 'Organise every customer and enquiry with HubSpot CRM.' },
  { name: 'Grow', text: 'Improve marketing, automation and customer retention.' },
]

const TYPE_PHRASES = ['turn your website into an enquiry system.', 'grow your business with social media.', 'win clients with paid ads.', 'automate your email follow-up.', 'convert visitors into enquiries.']

/** Floating solution labels around the hero portrait — kept to the edges so they never cover her face or the copy. */
const SOLUTION_CHIPS = [
  { label: 'Social Media', className: 'top-10 -right-2 sm:-right-7', delay: '0s' },
  { label: 'Paid Ads', className: 'top-[30%] -left-2 sm:-left-8', delay: '0.9s' },
  { label: 'Conversion', className: 'top-[40%] -right-2 sm:-right-8', delay: '1.8s' },
  { label: 'Website Audit', className: 'top-[57%] -left-2 sm:-left-9', delay: '0.45s' },
  { label: 'Lead Generation', className: 'right-3 bottom-[21%] sm:-right-5', delay: '1.35s' },
  { label: 'Email Automation', className: 'bottom-[25%] left-3 sm:-left-6', delay: '2.25s' },
]

/** Types a phrase, pauses, deletes it, types the next — looping forever. */
function Typewriter() {
  const [text, setText] = useState(TYPE_PHRASES[0])
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let phrase = 0
    let chars = TYPE_PHRASES[0].length
    let deleting = true
    let timer: ReturnType<typeof setTimeout>
    const step = () => {
      const current = TYPE_PHRASES[phrase]
      if (deleting) {
        chars -= 1
        setText(current.slice(0, chars))
        if (chars === 0) {
          deleting = false
          phrase = (phrase + 1) % TYPE_PHRASES.length
          timer = setTimeout(step, 350)
          return
        }
        timer = setTimeout(step, 38)
      } else {
        chars += 1
        setText(TYPE_PHRASES[phrase].slice(0, chars))
        if (chars === TYPE_PHRASES[phrase].length) {
          deleting = true
          timer = setTimeout(step, 1900)
          return
        }
        timer = setTimeout(step, 72)
      }
    }
    timer = setTimeout(step, 1900)
    return () => clearTimeout(timer)
  }, [])
  return (
    <span aria-hidden>
      {text}
      <span className="type-caret" />
    </span>
  )
}

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="grain relative overflow-hidden bg-[#0d0b0b] text-white">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div data-parallax="0.05" className="absolute -top-32 -right-32 size-[34rem] rounded-full bg-brand/25 blur-3xl" />
          <div data-parallax="0.12" aria-hidden className="text-outline absolute right-0 -bottom-6 font-display text-[16vw] opacity-60 leading-none font-semibold tracking-tight uppercase select-none">Grow</div>
          <div className="spin-slow absolute top-16 right-[6%] hidden size-32 rounded-full border border-dashed border-brand/20 lg:block" />
        </div>
        <div className="container-page relative z-10 grid items-center gap-12 pt-10 pb-16 md:pt-16 lg:grid-cols-12 lg:gap-10 lg:pt-20 lg:pb-24">
          <div className="lg:col-span-7">
            <Eyebrow className="intro !text-[oklch(0.76_0.09_16)]">Websites · Digital Marketing · Automation</Eyebrow>
            <h1 className="mt-7 text-[2.6rem] sm:text-5xl xl:text-6xl">
              <span className="line-mask"><span>Your Website</span></span>
              <span className="line-mask line-mask-2"><span>Should Do More</span></span>
              <span className="line-mask line-mask-3"><span>Than <em className="text-brand">Exist.</em></span></span>
            </h1>
            <p
              aria-label="I help service businesses turn your website into an enquiry system, grow with social media, win clients with paid ads, automate email follow-up and convert visitors into enquiries."
              className="mt-6 flex min-h-[4.5rem] items-start font-display text-2xl leading-[1.3] text-white/90 italic sm:text-[1.7rem]"
            >
              <span>
                I help service businesses{' '}
                <span className="text-[oklch(0.78_0.08_16)]"><Typewriter /></span>
              </span>
            </p>
            <p className="intro intro-3 mt-7 max-w-xl text-lg leading-relaxed text-white/85 md:text-xl">
              You have a website. But is it bringing in enquiries, helping customers find you, and supporting your
              business growth?
            </p>
            <p className="intro intro-3 mt-4 max-w-xl leading-relaxed text-white/60">
              I’m Stella Amoo. I help businesses build, improve, market and manage their online presence, so their
              website stops sitting quietly and starts working for them.
            </p>
            <div className="intro intro-4 mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink to="/get-a-quote" variant="light" arrow>
                Get a free quote
              </ButtonLink>
              <ButtonLink to="/services" variant="ghostLight">
                Explore my services
              </ButtonLink>
            </div>
            <div aria-hidden className="intro intro-4 mt-12 hidden items-center gap-3 text-[0.7rem] font-bold tracking-[0.24em] text-white/50 uppercase lg:flex">
              <span className="flex h-9 w-5.5 items-start justify-center rounded-full border border-white/30 pt-1.5">
                <span className="scroll-dot size-1 rounded-full bg-brand" />
              </span>
              Scroll to explore
            </div>
            <dl className="intro intro-4 mt-10 grid max-w-xl grid-cols-3 gap-6 border-t border-white/15 pt-6">
              <div>
                <dt className="sr-only">Years of experience</dt>
                <dd className="font-display text-3xl text-white">4–5<span className="text-brand"> yrs</span></dd>
                <dd className="mt-1 text-xs tracking-wide text-white/55 uppercase">Building & growing websites</dd>
              </div>
              <div>
                <dt className="sr-only">Services</dt>
                <dd className="font-display text-3xl text-white"><span data-count="10">10</span></dd>
                <dd className="mt-1 text-xs tracking-wide text-white/55 uppercase">Areas of support</dd>
              </div>
              <div>
                <dt className="sr-only">Journey steps</dt>
                <dd className="font-display text-3xl text-white"><span data-count="5">5</span><span className="text-brand"> steps</span></dd>
                <dd className="mt-1 text-xs tracking-wide text-white/55 uppercase">Build to grow</dd>
              </div>
            </dl>
          </div>

          <div className="intro intro-3 relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            <div aria-hidden className="absolute -inset-3 rounded-[2.4rem] border border-brand/20" />
            <div className="media-zoom relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-secondary">
              {/* To change the photo, replace /public/img/stella-amoo-office.jpg */}
              <img
                src={img(PORTRAIT, 720, { h: 900 })}
                srcSet={srcSet(PORTRAIT, [420, 640, 860, 1100], 1.25)}
                sizes="(min-width: 1024px) 40vw, (min-width: 640px) 28rem, 90vw"
                alt="Stella Amoo, founder of IamStellaAmoo, sitting at an office desk in a white shirt"
                width={720}
                height={900}
                fetchPriority="high"
                className="size-full object-cover grayscale transition-[filter] duration-700 hover:grayscale-0"
              />
            </div>
            <div aria-hidden className="absolute top-4 left-4 hidden size-24 sm:block">
              <svg viewBox="0 0 100 100" className="spin-slow size-full fill-white/80">
                <defs><path id="badge-circle" d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" /></defs>
                <text fontSize="9.5" letterSpacing="2.5"><textPath href="#badge-circle">IAMSTELLAAMOO · WEBSITES · GROWTH ·</textPath></text>
              </svg>
              <span className="absolute inset-0 grid place-items-center font-display text-2xl text-brand italic">S.</span>
            </div>
            <div aria-hidden className="pointer-events-none absolute inset-0 z-20">
              {SOLUTION_CHIPS.map((chip) => (
                <span key={chip.label} className={`solution-chip ${chip.className}`} style={{ animationDelay: chip.delay }}>
                  <span className="size-1.5 shrink-0 rounded-full bg-brand" />
                  {chip.label}
                </span>
              ))}
            </div>
            <div className="float-soft absolute -bottom-6 left-4 right-4 z-30 rounded-2xl border border-white/15 bg-white/10 p-4 shadow-[0_24px_48px_-30px_rgba(0,0,0,0.8)] backdrop-blur-md sm:right-auto sm:-left-6 sm:w-72">
              <p className="font-display text-xl leading-tight">Stella Amoo</p>
              <p className="mt-1 text-sm text-white/65">Digital Marketing & Growth Systems Strategist</p>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee relative z-10 overflow-hidden bg-primary py-6 text-primary-foreground" aria-hidden>
        <div className="marquee-track flex w-max items-center gap-8 pr-8">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center gap-8">
              {['Website Design', 'SEO & Visibility', 'Lead Generation', 'Email Marketing', 'CRM & Automation', 'Social Media', 'Booking Systems', 'Analytics'].map((w) => (
                <span key={w} className="flex items-center gap-8 font-display text-3xl whitespace-nowrap italic">
                  {w} <span className="size-1.5 rounded-full bg-brand" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* STORY */}
      <section className="section bg-secondary" aria-labelledby="story-title">
        <div className="container-page grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Eyebrow className="reveal">The story most businesses know</Eyebrow>
              <h2 id="story-title" className="reveal mt-5 text-4xl sm:text-5xl md:text-[3.5rem]">
                You Built a Website. So, What Happens Next?
              </h2>
              <div className="reveal mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
                <p>
                  Many businesses spend time and money on a website. It goes live, everyone is happy, and then…
                  not much happens.
                </p>
                <p>
                  A website is a bit like opening a shop. Having the shop is a good start, but people still need to
                  find it, understand what you sell, and know how to buy from you.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ol className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-background">
              {struggles.map((s, i) => (
                <li key={s.title} className="reveal flex gap-5 p-6 sm:p-7">
                  <span className="font-display text-2xl text-brand italic">0{i + 1}</span>
                  <div>
                    <h3 className="font-sans text-lg font-semibold tracking-normal">{s.title}</h3>
                    <p className="mt-1 text-muted-foreground">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="reveal mt-8 rounded-2xl border border-border bg-background p-6 sm:p-8">
              <h3 className="text-3xl">“But AI can build a website for me now.”</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                That’s true. AI website builders make it much easier and faster to create a website. But a website
                that looks finished is not always a website that works. When something goes wrong, you may still need
                a real person who understands what is happening behind the scenes, such as:
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {aiIssues.map((x) => (
                  <li key={x} className="rounded-full border border-border bg-secondary px-3.5 py-1.5 text-sm">
                    {x}
                  </li>
                ))}
              </ul>
            </div>

            <div className="reveal mt-8 rounded-2xl bg-primary p-6 text-primary-foreground sm:p-8">
              <p className="eyebrow !text-[oklch(0.78_0.08_16)]">Where I come in</p>
              <p data-fill className="text-fill mt-4 font-display text-[1.9rem] leading-snug">
                IamStellaAmoo is the human support behind your online business: building, fixing, improving and
                connecting the pieces so your website actually helps you grow.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FIVE STAGES */}
      <section className="section bg-background" aria-labelledby="stages-title">
        <div className="container-page">
          <div className="grid items-end gap-6 lg:grid-cols-2">
            <div className="reveal">
              <Eyebrow>How I help</Eyebrow>
              <h2 id="stages-title" className="mt-5 text-4xl sm:text-5xl md:text-[3.5rem]">
                More Than Website Design. Complete Digital Support.
              </h2>
            </div>
            <p className="reveal text-lg leading-relaxed text-muted-foreground lg:pb-2">
              A good online presence is not one task. It is a journey with five steps. You can start with the step you
              need most today, and add the others when you are ready.
            </p>
          </div>

          <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
            {stages.map((s, i) => (
              <li key={s.name} className="reveal group relative bg-background p-7 transition-colors hover:bg-secondary">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-[0.2em] text-muted-foreground">STEP {i + 1}</span>
                  {i < stages.length - 1 && (
                    <ArrowRight aria-hidden className="hidden size-4 text-muted-foreground/60 lg:block" />
                  )}
                </div>
                <h3 className="mt-10 font-sans text-lg font-bold tracking-[0.14em] uppercase">{s.name}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted-foreground">{s.text}</p>
                <span aria-hidden className="absolute bottom-0 left-0 h-0.5 w-0 bg-brand transition-all duration-500 group-hover:w-full motion-reduce:transition-none" />
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="section bg-secondary" aria-labelledby="services-title">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                eyebrow="Services"
                title={<span id="services-title">What I Can Help You With</span>}
                intro="Ten areas of support, all explained in plain English. Pick one, or let me help you decide."
              />
              <div className="reveal mt-8 flex flex-wrap gap-3">
                <ButtonLink to="/services" arrow>
                  See all services
                </ButtonLink>
              </div>
            </div>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
            {services.map((s, i) => {
              const Icon = s.icon
              return (
                <li key={s.id} className="reveal">
                  <Link
                    data-tilt
                    to="/services"
                    hash={s.id}
                    className="service-card group flex h-full flex-col rounded-2xl border border-border bg-background p-6 transition-[border-color,box-shadow] duration-300 hover:border-foreground/25 hover:shadow-[0_20px_40px_-30px_rgba(0,0,0,0.35)] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40"
                  >
                    <div className="flex items-start justify-between">
                      <span className="inline-flex size-11 items-center justify-center rounded-full bg-brand-soft text-brand">
                        <Icon aria-hidden className="size-5" strokeWidth={1.6} />
                      </span>
                      <span className="font-display text-lg text-muted-foreground italic">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="mt-6 text-2xl">{s.title}</h3>
                    <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-muted-foreground">{s.summary}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold group-hover:text-brand">
                      Learn more <ArrowUpRight aria-hidden className="size-4" />
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* FOUNDER */}
      <section className="section bg-background" aria-labelledby="founder-title">
        <div className="container-page grid items-center gap-12 md:grid-cols-12 lg:gap-20">
          <div className="reveal relative mx-auto w-full max-w-sm md:col-span-5 md:max-w-none">
            <div className="reveal clip-reveal media-zoom aspect-[4/5] overflow-hidden rounded-[2rem] bg-secondary">
              {/* To change the photo, replace /public/img/stella-amoo-white-shirt-gold-jewelry.jpg */}
              <img
                src={img(FOUNDER, 640, { h: 800 })}
                srcSet={srcSet(FOUNDER, [420, 640, 900], 1.25)}
                sizes="(min-width: 768px) 38vw, 90vw"
                alt="Stella Amoo in a white shirt and gold jewellery, resting her chin on her hands"
                width={640}
                height={800}
                loading="lazy"
                decoding="async"
                className="size-full object-cover"
              />
            </div>
            <div aria-hidden className="absolute -right-4 -bottom-4 -z-10 size-full rounded-[2rem] border border-brand/30" />
          </div>
          <div className="md:col-span-7">
            <Eyebrow className="reveal">Meet the founder</Eyebrow>
            <h2 id="founder-title" className="reveal mt-5 text-4xl sm:text-5xl md:text-[3.5rem]">
              Hello, I’m Stella.
            </h2>
            <div className="reveal mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
              <p>
                For four to five years, I have been building websites on Squarespace and other website platforms,
                working with clients through Fiverr and Upwork.
              </p>
              <p>
                Along the way I noticed something: many businesses struggle <em>after</em> their website goes live.
                So I kept learning, growing my skills in SEO, digital marketing, HubSpot CRM, email marketing and
                automation, to help with what comes next.
              </p>
            </div>
            <ul className="reveal mt-7 grid gap-3 sm:grid-cols-2">
              {[
                'B.Sc. Economics, Obafemi Awolowo University',
                'Squarespace Circle Member',
                '4–5 years with Squarespace & CMS platforms',
                'Freelancer on Fiverr and Upwork',
              ].map((f) => (
                <li key={f} className="flex gap-2.5 text-[0.95rem]">
                  <Check aria-hidden className="mt-1 size-4 shrink-0 text-brand" /> {f}
                </li>
              ))}
            </ul>
            <div className="reveal mt-9">
              <ButtonLink to="/about" variant="outline" arrow>
                Read my story
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* PORTFOLIO PREVIEW */}
      <section className="section bg-secondary" aria-labelledby="work-title">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Work & portfolio"
              title={<span id="work-title">A Look at How I Work</span>}
              intro="These demonstration projects show the kinds of problems I solve and how I approach them. Real client work will be added here over time."
            />
            <ButtonLink to="/portfolio" variant="outline" arrow className="reveal shrink-0 self-start md:self-auto">
              View portfolio
            </ButtonLink>
          </div>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((p) => (
              <li key={p.slug} className="reveal">
                <ProjectCard project={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <QuoteCta />
    </>
  )
}
