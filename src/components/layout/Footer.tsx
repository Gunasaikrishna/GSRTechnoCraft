import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router'
import { mainNav, site, whatsappLink } from '@/config/site'
import { services } from '@/data/services'
import { Logo } from '@/components/ui/Logo'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-navy-100" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="bg-grid-dark mask-fade-b pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-brand-500/20 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-x relative pt-20 pb-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1 – brand */}
          <div className="lg:col-span-4">
            <Link to="/" aria-label="GSR Technocraft home" className="inline-block rounded-2xl bg-white px-4 py-3 shadow-soft">
              <Logo className="w-[180px] sm:w-[190px]" />
            </Link>
            <p className="mt-6 max-w-sm leading-relaxed text-navy-200">
              GSR Technocraft delivers software development, artificial intelligence, automation and digital
              transformation solutions that help businesses modernise operations and grow with confidence.
            </p>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2.5 text-sm font-semibold text-white ring-1 ring-white/15 transition hover:bg-[#168a4a] hover:ring-transparent"
            >
              <WhatsAppIcon className="size-4" /> Chat with us on WhatsApp
            </a>
          </div>

          {/* Column 2 – quick links */}
          <nav className="lg:col-span-2" aria-label="Quick links">
            <h3 className="font-display text-sm font-semibold tracking-[0.14em] text-white uppercase">Quick Links</h3>
            <ul className="mt-5 space-y-3">
              {mainNav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-navy-200 transition hover:text-cyan-300">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/privacy-policy" className="text-navy-200 transition hover:text-cyan-300">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="text-navy-200 transition hover:text-cyan-300">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </nav>

          {/* Column 3 – services */}
          <nav className="lg:col-span-3" aria-label="Our services">
            <h3 className="font-display text-sm font-semibold tracking-[0.14em] text-white uppercase">Our Services</h3>
            <ul className="mt-5 space-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} className="text-navy-200 transition hover:text-cyan-300">
                    {s.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 4 – contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold tracking-[0.14em] text-white uppercase">Contact</h3>
            <address className="mt-5 space-y-4 not-italic">
              <a href={`mailto:${site.email}`} className="flex items-start gap-3 text-navy-200 transition hover:text-cyan-300">
                <Mail className="mt-0.5 size-5 shrink-0 text-cyan-400" aria-hidden="true" />
                <span className="break-all">{site.email}</span>
              </a>
              <a href={site.phoneHref} className="flex items-start gap-3 text-navy-200 transition hover:text-cyan-300">
                <Phone className="mt-0.5 size-5 shrink-0 text-cyan-400" aria-hidden="true" />
                {site.phone}
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-navy-200 transition hover:text-cyan-300"
              >
                <WhatsAppIcon className="mt-0.5 size-5 shrink-0 text-cyan-400" />
                WhatsApp: {site.phone}
              </a>
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-navy-200 transition hover:text-cyan-300"
              >
                <MapPin className="mt-0.5 size-5 shrink-0 text-cyan-400" aria-hidden="true" />
                <span>
                  View our location on Google Maps
                  <ArrowUpRight className="ml-1 inline size-4" aria-hidden="true" />
                </span>
              </a>
            </address>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-navy-300 sm:flex-row sm:items-center sm:justify-between">
          <p>© {site.copyrightYear} GSR Technocraft. All Rights Reserved.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link to="/privacy-policy" className="hover:text-cyan-300">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-cyan-300">
              Terms &amp; Conditions
            </Link>
            <span className="font-display font-semibold tracking-[0.18em] text-navy-200">{site.tagline}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
