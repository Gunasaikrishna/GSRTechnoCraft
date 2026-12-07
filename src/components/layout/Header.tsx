import { ArrowRight, ChevronDown, Mail, Menu, Phone, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { mainNav, site, whatsappLink } from '@/config/site'
import { services } from '@/data/services'
import { cn } from '@/lib/cn'
import { ButtonLink } from '@/components/ui/Button'
import { Logo } from '@/components/ui/Logo'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'relative rounded-full px-2.5 py-2 text-[0.94rem] font-medium transition-colors xl:px-3.5',
    isActive ? 'text-brand-700' : 'text-navy-800 hover:text-brand-600',
  )

function ServicesMenu() {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)
  const closeTimer = useRef<number | undefined>(undefined)
  const openedByHover = useRef(false)
  const location = useLocation()
  const isActive = location.pathname.startsWith('/services')

  useEffect(() => setOpen(false), [location.pathname])
  useEffect(() => {
    if (!open) openedByHover.current = false
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onClick = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [open])

  // Mouse users get hover-to-open; the chevron button toggles for touch and keyboard users.
  // If the menu was just opened by hover, a click on the chevron keeps it open instead of closing it.
  const onPointerEnter = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    window.clearTimeout(closeTimer.current)
    if (!open) openedByHover.current = true
    setOpen(true)
  }
  const onPointerLeave = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    closeTimer.current = window.setTimeout(() => setOpen(false), 160)
  }
  const onToggle = () => {
    if (open && openedByHover.current) {
      openedByHover.current = false
      return
    }
    openedByHover.current = false
    setOpen((v) => !v)
  }

  return (
    <div ref={wrapRef} className="relative" onPointerEnter={onPointerEnter} onPointerLeave={onPointerLeave}>
      <div className="flex items-center">
        <NavLink to="/services" className={() => cn(navLinkClass({ isActive }), 'pr-1 xl:pr-1')}>
          Services
        </NavLink>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="services-menu"
          aria-label={open ? 'Close services menu' : 'Open services menu'}
          onClick={onToggle}
          className="rounded-full p-1.5 text-navy-700 hover:bg-navy-50 hover:text-brand-600"
        >
          <ChevronDown className={cn('size-4 transition-transform duration-200', open && 'rotate-180')} aria-hidden="true" />
        </button>
      </div>

      <div
        id="services-menu"
        className={cn(
          'absolute top-full left-1/2 z-50 w-[min(92vw,760px)] -translate-x-1/2 pt-4 transition-all duration-200',
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0',
        )}
      >
        <div className="overflow-hidden rounded-3xl border border-navy-100 bg-white shadow-lift">
          <ul className="grid grid-cols-2 gap-1 p-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  to={`/services/${s.slug}`}
                  className="group flex items-start gap-3 rounded-2xl p-3 transition-colors hover:bg-surface"
                >
                  <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 transition-colors group-hover:bg-navy-900 group-hover:text-cyan-300">
                    <s.icon className="size-[18px]" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-navy-900">{s.navLabel}</span>
                    <span className="mt-0.5 line-clamp-1 text-xs text-muted">{s.features.slice(0, 3).join(' · ')}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-between gap-4 border-t border-navy-100 bg-surface px-6 py-4">
            <p className="text-sm text-muted">Not sure which service fits? We will help you decide.</p>
            <Link to="/services" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700">
              All services <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setMobileServicesOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    if (!mobileOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMobileOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,border-color] duration-300',
        // Note: backdrop-filter would make the header the containing block of the fixed mobile
        // menu panel, so it is only applied while the mobile menu is closed.
        mobileOpen
          ? 'border-b border-navy-100 bg-white'
          : scrolled
            ? 'border-b border-navy-100/80 bg-white/90 shadow-[0_8px_30px_-20px_rgb(16_36_72/0.35)] backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent',
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className="container-x flex h-[76px] items-center justify-between gap-4 lg:h-[84px]">
        <Link to="/" className="shrink-0" aria-label="GSR Technocraft home">
          <Logo eager className="lg:w-[176px] xl:w-[196px]" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
          {mainNav.map((item) =>
            item.to === '/services' ? (
              <ServicesMenu key={item.to} />
            ) : (
              <NavLink key={item.to} to={item.to} end={item.to === '/'} className={navLinkClass}>
                {item.label}
              </NavLink>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <ButtonLink to="/contact" size="sm" className="max-sm:hidden">
            <span>
              <span className="lg:hidden xl:inline">Get a </span>Free Consultation
            </span>
            <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-0.5" aria-hidden="true" />
          </ButtonLink>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-navy-100 bg-white text-navy-900 lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      <div
        id="mobile-menu"
        className={cn(
          'fixed inset-x-0 top-[76px] bottom-0 overflow-y-auto overscroll-contain bg-white transition-all duration-300 lg:hidden',
          mobileOpen ? 'visible opacity-100' : 'invisible -translate-y-2 opacity-0',
        )}
      >
        <nav aria-label="Mobile" className="container-x flex flex-col py-6">
          {mainNav.map((item) =>
            item.to === '/services' ? (
              <div key={item.to} className="border-b border-navy-100">
                <div className="flex items-center justify-between">
                  <NavLink to="/services" className="flex-1 py-4 text-lg font-semibold text-navy-900">
                    Services
                  </NavLink>
                  <button
                    type="button"
                    className="inline-flex size-11 items-center justify-center rounded-full text-navy-700"
                    aria-expanded={mobileServicesOpen}
                    aria-controls="mobile-services"
                    aria-label={mobileServicesOpen ? 'Hide services' : 'Show services'}
                    onClick={() => setMobileServicesOpen((v) => !v)}
                  >
                    <ChevronDown className={cn('size-5 transition-transform', mobileServicesOpen && 'rotate-180')} aria-hidden="true" />
                  </button>
                </div>
                <ul id="mobile-services" className={cn('gap-1 pb-4', mobileServicesOpen ? 'grid' : 'hidden')}>
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link to={`/services/${s.slug}`} className="flex items-center gap-3 rounded-xl px-2 py-2.5 text-navy-800 hover:bg-surface">
                        <s.icon className="size-5 text-brand-600" strokeWidth={1.8} aria-hidden="true" />
                        {s.navLabel}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  cn('border-b border-navy-100 py-4 text-lg font-semibold', isActive ? 'text-brand-600' : 'text-navy-900')
                }
              >
                {item.label}
              </NavLink>
            ),
          )}
          <div className="mt-8 grid gap-3">
            <ButtonLink to="/contact" size="lg">
              Get a Free Consultation <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href={whatsappLink()} external variant="whatsapp" size="lg">
              <WhatsAppIcon className="size-5" /> Chat on WhatsApp
            </ButtonLink>
          </div>
          <div className="mt-8 space-y-3 text-sm text-muted">
            <a href={`mailto:${site.email}`} className="flex items-center gap-3 hover:text-brand-600">
              <Mail className="size-4" aria-hidden="true" /> {site.email}
            </a>
            <a href={site.phoneHref} className="flex items-center gap-3 hover:text-brand-600">
              <Phone className="size-4" aria-hidden="true" /> {site.phone}
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}
