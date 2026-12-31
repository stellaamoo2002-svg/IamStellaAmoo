import { createFileRoute, Link } from '@tanstack/react-router'
import { PageHeader } from '@/components/site/ui'
import { site } from '@/config/site'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/privacy')({
  head: () =>
    pageHead({
      title: 'Privacy Policy | IamStellaAmoo',
      description: 'How IamStellaAmoo collects, uses and protects the information you share through this website.',
      path: '/privacy',
    }),
  component: Privacy,
})

const updated = '30 November 2026'

function Privacy() {
  return (
    <>
      <PageHeader
        eyebrow="Privacy"
        title="Privacy Policy"
        intro={<p>A plain-English explanation of what happens to the information you share with me. Last updated {updated}.</p>}
      />
      <article className="container-page py-14 md:py-20">
        <div className="max-w-reading space-y-10 text-[1.05rem] leading-relaxed text-foreground/85 [&_h2]:text-3xl [&_h2]:text-foreground [&_p+p]:mt-4 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
          <section>
            <h2>Who I am</h2>
            <p className="mt-4">
              This website belongs to {site.brand}, run by {site.founder}. When this policy says “I”, “me” or “my”,
              it means {site.founder}.
            </p>
          </section>
          <section>
            <h2>What information I collect</h2>
            <p className="mt-4">I only collect what you choose to send me through the forms on this website:</p>
            <ul>
              <li>Your name, business name, email address, WhatsApp number and country.</li>
              <li>Details about your project, your business, the problem you are facing and your goals.</li>
              <li>Any file you choose to upload, and any extra comments.</li>
            </ul>
          </section>
          <section>
            <h2>How I use it</h2>
            <ul>
              <li>To read and reply to your quote request or message.</li>
              <li>To prepare a quote or custom offer for you.</li>
              <li>To keep a record of our conversation if we work together.</li>
            </ul>
            <p className="mt-4">I do not sell your information, and I do not add you to a mailing list without your permission.</p>
          </section>
          <section>
            <h2>How it is stored and protected</h2>
            <p className="mt-4">
              Form submissions are sent over a secure, encrypted connection (HTTPS) and emailed to me using Resend.
              This website is hosted by Cloudflare. Spam filtering is used to block automated junk messages. Only I
              can see the submissions.
            </p>
            <p>
              If we decide to work together, I may also keep your contact details in my business tools, such as
              HubSpot CRM, so I can manage our project.
            </p>
          </section>
          <section>
            <h2>Analytics and cookies</h2>
            <p className="mt-4">
              This website may use tools such as Google Analytics to understand how many people visit and which pages
              are useful. These tools may use cookies. They help me improve the website and are not used to identify
              you personally.
            </p>
          </section>
          <section>
            <h2>How long I keep it</h2>
            <p className="mt-4">
              I keep your information only for as long as it is needed to reply to you, deliver a project or meet
              legal and accounting requirements. After that, it is deleted.
            </p>
          </section>
          <section>
            <h2>Your choices</h2>
            <p className="mt-4">
              You can ask me to show you, correct or delete the information you have shared at any time. Just send a
              request through the{' '}
              <Link to="/get-a-quote" hash="contact" className="font-semibold underline underline-offset-4 hover:text-brand">
                contact form
              </Link>
              {site.email ? (
                <>
                  {' '}or email{' '}
                  <a href={`mailto:${site.email}`} className="font-semibold underline underline-offset-4">
                    {site.email}
                  </a>
                </>
              ) : null}
              .
            </p>
          </section>
        </div>
      </article>
    </>
  )
}
