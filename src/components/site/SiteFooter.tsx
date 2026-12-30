import { Link } from '@tanstack/react-router'
import { IconBrandWhatsapp, IconMail, IconPhone, IconWorld } from '@tabler/icons-react'
import { activeSocials, emailHref, navLinks, phoneHref, site, whatsappHref } from '@/config/site'
import { services } from '@/content/services'
import { SocialIcon } from './SocialIcon'

const footerLink =
  'rounded-sm text-[0.95rem] text-white/70 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-white/40'

export function SiteFooter() {
  const email = emailHref()
  const phone = phoneHref()
  const whatsapp = whatsappHref()
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[oklch(0.2_0.006_60)] text-white">
      <div className="container-page pt-16 pb-28 md:pt-20 md:pb-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              to="/"
              aria-label={`${site.displayName}, home`}
              className="inline-flex rounded-sm focus-visible:ring-[3px] focus-visible:ring-white/40 focus-visible:outline-none"
            >
              <img src="/img/logo-light.png" alt="" width={341} height={239} loading="lazy" className="h-28 w-auto" />
            </Link>
            <p className="mt-6 max-w-sm leading-relaxed text-white/70">{site.statement}</p>
            <p className="mt-2 text-sm text-white/50">{site.positioning}.</p>

            <ul className="mt-8 space-y-3" aria-label="Contact details">
              <li>
                {email ? (
                  <a href={email} className={`${footerLink} inline-flex items-center gap-3`}>
                    <IconMail aria-hidden stroke={1.6} className="size-5" /> {site.email}
                  </a>
                ) : (
                  <Link to="/get-a-quote" hash="contact" className={`${footerLink} inline-flex items-center gap-3`}>
                    <IconMail aria-hidden stroke={1.6} className="size-5" /> Email: send me a message
                  </Link>
                )}
              </li>
              {phone && (
                <li>
                  <a href={phone} className={`${footerLink} inline-flex items-center gap-3`}>
                    <IconPhone aria-hidden stroke={1.6} className="size-5" /> {site.phone}
                  </a>
                </li>
              )}
              <li>
                {whatsapp ? (
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${footerLink} inline-flex items-center gap-3`}
                  >
                    <IconBrandWhatsapp aria-hidden stroke={1.6} className="size-5" /> Chat on WhatsApp
                  </a>
                ) : (
                  <Link to="/get-a-quote" hash="contact" className={`${footerLink} inline-flex items-center gap-3`}>
                    <IconBrandWhatsapp aria-hidden stroke={1.6} className="size-5" /> WhatsApp: share your number in the form
                  </Link>
                )}
              </li>
              <li>
                <a
                  href={site.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${footerLink} inline-flex items-center gap-3`}
                >
                  <IconWorld aria-hidden stroke={1.6} className="size-5" /> My Canva portfolio
                </a>
              </li>
            </ul>
          </div>

          <nav aria-label="Footer" className="md:col-span-2">
            <h2 className="font-sans text-xs font-bold tracking-[0.2em] text-white/50 uppercase">Pages</h2>
            <ul className="mt-5 space-y-3">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className={footerLink}>
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/get-a-quote" className={footerLink}>
                  Get a Quote
                </Link>
              </li>
              <li>
                <Link to="/privacy" className={footerLink}>
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h2 className="font-sans text-xs font-bold tracking-[0.2em] text-white/50 uppercase">Services</h2>
            <ul className="mt-5 space-y-3">
              {services.slice(0, 6).map((s) => (
                <li key={s.id}>
                  <Link to="/services" hash={s.id} className={footerLink}>
                    {s.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/services" className={`${footerLink} text-white`}>
                  All services →
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="font-sans text-xs font-bold tracking-[0.2em] text-white/50 uppercase">Start here</h2>
            <p className="mt-5 text-[0.95rem] leading-relaxed text-white/70">
              Not sure what you need? Describe the problem and I’ll suggest a plan.
            </p>
            <Link
              to="/get-a-quote"
              search={{ type: 'custom' }}
              className="mt-4 inline-flex rounded-sm border-b border-white/40 pb-0.5 text-sm font-bold tracking-[0.12em] text-white uppercase transition-colors hover:border-white"
            >
              Request a custom offer
            </Link>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8">
          <h2 className="sr-only">Find me online</h2>
          <ul className="flex flex-wrap gap-2.5">
            {activeSocials.map((s) => (
              <li key={s.key}>
                <SocialIcon social={s} />
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-2 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {year} {site.brand}. All rights reserved.
            </p>
            <p>
              <Link to="/privacy" className="hover:text-white">
                Privacy Policy
              </Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
