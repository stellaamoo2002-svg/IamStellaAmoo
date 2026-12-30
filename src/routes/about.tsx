import { createFileRoute } from '@tanstack/react-router'
import { BookOpen, Compass, GraduationCap, Hammer, Lightbulb, Sprout } from 'lucide-react'
import { ButtonLink, Eyebrow, QuoteCta } from '@/components/site/ui'
import { img, pageHead, srcSet } from '@/lib/seo'

export const Route = createFileRoute('/about')({
  head: () =>
    pageHead({
      title: 'About Stella Amoo | IamStellaAmoo',
      description:
        'Meet Stella Amoo: B.Sc. Economics graduate from Obafemi Awolowo University, Squarespace Circle Member and website specialist growing into SEO, HubSpot CRM, email marketing and automation.',
      path: '/about',
    }),
  component: About,
})

const PHOTO = '/img/stella-amoo-studio-standing.jpg'
const PHOTO_2 = '/img/stella-amoo-pinstripe-arms-folded.jpg'

const experience = [
  {
    icon: GraduationCap,
    title: 'B.Sc. Economics',
    text: 'I studied Economics at Obafemi Awolowo University. It taught me to think about how businesses work, how people make decisions and why value matters.',
  },
  {
    icon: Hammer,
    title: '4–5 years building websites',
    text: 'I have spent four to five years working with Squarespace and other CMS website platforms, designing, fixing and improving websites.',
  },
  {
    icon: BookOpen,
    title: 'Squarespace Circle Member',
    text: 'I am a member of the Squarespace Circle, a community for people who build websites on Squarespace for clients.',
  },
  {
    icon: Compass,
    title: 'Freelancing on Fiverr & Upwork',
    text: 'Through Fiverr and Upwork, I have worked with businesses on their websites, which showed me the everyday problems owners face.',
  },
  {
    icon: Sprout,
    title: 'Growing new skills',
    text: 'I am developing my expertise in digital marketing, SEO, HubSpot CRM, email marketing and automation, so I can help beyond the design stage.',
  },
]

const beliefs = [
  {
    title: 'A website is a tool, not a trophy.',
    text: 'It should help people find you, understand you and contact you. Looking nice is only part of the job.',
  },
  {
    title: 'Simple beats complicated.',
    text: 'If a customer, or you, cannot understand how something works, it needs to be simpler.',
  },
  {
    title: 'Honesty builds trust.',
    text: 'I will tell you what I think you need, and what you don’t. No empty promises and no confusing jargon.',
  },
  {
    title: 'Small systems make a big difference.',
    text: 'A working form, a tidy CRM and a timely follow-up email can change how a business runs day to day.',
  },
]

function About() {
  return (
    <>
      <section className="bg-background">
        <div className="container-page grid items-center gap-12 pt-12 pb-16 md:pt-20 lg:grid-cols-12 lg:gap-16 lg:pb-24">
          <div className="lg:col-span-7">
            <Eyebrow className="intro">About me</Eyebrow>
            <h1 className="intro intro-2 mt-6 text-[3rem] sm:text-7xl">Hello, I’m Stella Amoo.</h1>
            <div className="intro intro-3 mt-7 max-w-xl space-y-4 text-lg leading-relaxed text-muted-foreground md:text-xl">
              <p>
                I help businesses build, improve, market and manage their digital presence. I care about one simple
                thing: that your website and online tools actually help your business.
              </p>
              <p className="text-base md:text-lg">
                Here is a little about where I come from, what I have learned, and why I started IamStellaAmoo.
              </p>
            </div>
            <nav aria-label="On this page" className="intro intro-4 mt-8 flex flex-wrap gap-2">
              {[
                ['my-story', 'My Story'],
                ['my-experience', 'My Experience'],
                ['what-i-believe', 'What I Believe'],
                ['why-i-started', 'Why I Started'],
                ['what-im-building', 'What I’m Building'],
              ].map(([id, label]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="rounded-full border border-border px-4 py-2 text-sm transition-colors hover:border-foreground hover:bg-secondary"
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>
          <div className="intro intro-3 mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            <div className="aspect-[2/3] overflow-hidden rounded-[2rem] bg-secondary">
              {/* To change the photo, replace /public/img/stella-amoo-studio-standing.jpg */}
              <img
                src={img(PHOTO, 720, { h: 1080 })}
                srcSet={srcSet(PHOTO, [420, 640, 900, 1024], 1.5)}
                sizes="(min-width: 1024px) 38vw, (min-width: 640px) 28rem, 90vw"
                alt="Stella Amoo standing in a white shirt and black trousers, leaning on a white pedestal"
                width={720}
                height={1080}
                fetchPriority="high"
                className="size-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* MY STORY */}
      <section id="my-story" className="section bg-secondary" aria-labelledby="my-story-title">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow className="reveal">Chapter one</Eyebrow>
            <h2 id="my-story-title" className="reveal mt-5 text-4xl sm:text-5xl">
              My Story
            </h2>
          </div>
          <div className="prose-simple reveal max-w-reading text-lg leading-relaxed text-foreground/85 lg:col-span-8">
            <p>
              I didn’t start out in tech. I studied Economics at Obafemi Awolowo University, where I learned how
              businesses make money, how customers make choices and why small decisions can have a big effect.
            </p>
            <p>
              My path into websites came through curiosity. I started building websites, first on Squarespace and
              then on other CMS platforms. (A CMS, or content management system, is a tool that lets you build and
              edit a website without writing code.) I loved turning a business idea into something people could see
              and use.
            </p>
            <p>
              Over the next four to five years, I designed and fixed websites for clients through Fiverr and Upwork.
              Every project taught me something new about what businesses need, and what they often don’t get.
            </p>
          </div>
        </div>
      </section>

      {/* MY EXPERIENCE */}
      <section id="my-experience" className="section bg-background" aria-labelledby="my-experience-title">
        <div className="container-page">
          <div className="max-w-3xl">
            <Eyebrow className="reveal">Background</Eyebrow>
            <h2 id="my-experience-title" className="reveal mt-5 text-4xl sm:text-5xl">
              My Experience
            </h2>
            <p className="reveal mt-5 text-lg leading-relaxed text-muted-foreground">
              No big claims, just the facts about where my skills come from.
            </p>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {experience.map((e) => {
              const Icon = e.icon
              return (
                <li key={e.title} className="reveal rounded-2xl border border-border bg-background p-7">
                  <span className="inline-flex size-11 items-center justify-center rounded-full bg-brand-soft text-brand">
                    <Icon aria-hidden className="size-5" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-6 text-2xl">{e.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{e.text}</p>
                </li>
              )
            })}
            <li className="reveal flex flex-col justify-between rounded-2xl bg-primary p-7 text-primary-foreground">
              <Lightbulb aria-hidden className="size-6 text-[oklch(0.8_0.07_40)]" strokeWidth={1.6} />
              <p className="mt-6 font-display text-2xl leading-snug text-white">
                Want to see how I approach a project? Take a look at my portfolio.
              </p>
              <ButtonLink to="/portfolio" variant="light" small arrow className="mt-6 self-start">
                View portfolio
              </ButtonLink>
            </li>
          </ul>
        </div>
      </section>

      {/* WHAT I BELIEVE */}
      <section id="what-i-believe" className="section bg-secondary" aria-labelledby="believe-title">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow className="reveal">My approach</Eyebrow>
            <h2 id="believe-title" className="reveal mt-5 text-4xl sm:text-5xl">
              What I Believe
            </h2>
          </div>
          <ol className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:col-span-8">
            {beliefs.map((b, i) => (
              <li key={b.title} className="reveal bg-background p-7">
                <span className="font-display text-xl text-brand italic">0{i + 1}</span>
                <h3 className="mt-3 text-2xl">{b.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{b.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* WHY I STARTED */}
      <section id="why-i-started" className="section bg-background" aria-labelledby="why-title">
        <div className="container-page grid items-center gap-12 md:grid-cols-12 lg:gap-20">
          <div className="md:col-span-7">
            <Eyebrow className="reveal">The turning point</Eyebrow>
            <h2 id="why-title" className="reveal mt-5 text-4xl sm:text-5xl">
              Why I Started IamStellaAmoo
            </h2>
            <div className="prose-simple reveal mt-6 text-lg leading-relaxed text-foreground/85">
              <p>
                After building many websites, I kept seeing the same pattern. A business would launch a beautiful new
                website, and a few months later the owner would ask: <em>“Why isn’t anyone contacting me?”</em>
              </p>
              <p>
                Some websites could not be found on Google. Some had contact forms that quietly stopped working.
                Others had enquiries coming in, but no system to keep track of them, so good leads were forgotten.
              </p>
              <p>
                I realised that designing the website was only the beginning. Businesses needed someone who could
                help with what happens next. So I decided to grow my skills beyond design, into SEO, digital
                marketing, HubSpot CRM, email marketing and automation, and to bring it all together under one name:
                IamStellaAmoo.
              </p>
            </div>
          </div>
          <figure className="reveal relative mx-auto w-full max-w-sm md:col-span-5 md:max-w-none">
            <div className="aspect-[4/5] overflow-hidden rounded-[2rem] bg-secondary">
              <img
                src={img(PHOTO_2, 640, { h: 800 })}
                srcSet={srcSet(PHOTO_2, [420, 640, 900], 1.25)}
                sizes="(min-width: 768px) 36vw, 90vw"
                alt="Stella Amoo in a black pinstripe blazer with her arms folded"
                width={640}
                height={800}
                loading="lazy"
                decoding="async"
                className="size-full object-cover"
              />
            </div>
            <figcaption className="mt-4 font-display text-xl text-muted-foreground italic">
              “Your website should do more than exist.”
            </figcaption>
          </figure>
        </div>
      </section>

      {/* WHAT I'M BUILDING */}
      <section id="what-im-building" className="section bg-secondary" aria-labelledby="building-title">
        <div className="container-page">
          <div className="reveal mx-auto max-w-3xl text-center">
            <Eyebrow className="justify-center">Looking ahead</Eyebrow>
            <h2 id="building-title" className="mt-5 text-4xl sm:text-5xl">
              What I’m Building
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-foreground/85">
              IamStellaAmoo is growing into a place where businesses can get complete, practical digital support from
              one trusted person: a website that works, a way to be found, a simple system to manage customers, and
              marketing that keeps people coming back.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              I am still learning every day, and I am proud of that. Each new skill I add is one more way I can help
              your business work better online.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink to="/services" arrow>
                See how I can help
              </ButtonLink>
              <ButtonLink to="/get-a-quote" variant="outline">
                Get a free quote
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <QuoteCta />
    </>
  )
}
