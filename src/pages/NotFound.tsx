import { ArrowRight, House } from 'lucide-react'
import { Link } from 'react-router'
import { services } from '@/data/services'
import { Seo } from '@/components/seo/Seo'
import { ButtonLink } from '@/components/ui/Button'

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page Not Found"
        description="The page you are looking for could not be found. Explore GSR Technocraft services or contact our team."
        path="/404"
        noindex
      />
      <section className="relative overflow-hidden bg-gradient-to-b from-surface to-white pt-[140px] pb-24 sm:pt-[170px]">
        <div className="bg-grid mask-radial pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="container-x relative text-center">
          <p className="font-display text-7xl font-extrabold text-gradient sm:text-8xl">404</p>
          <h1 className="mt-6 text-3xl font-bold sm:text-4xl">This page could not be found</h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted">
            The link may be outdated or the page may have moved. Try one of the links below.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink to="/" size="lg">
              <House className="size-5" aria-hidden="true" /> Back to Home
            </ButtonLink>
            <ButtonLink to="/contact" size="lg" variant="outline">
              Contact Us
            </ButtonLink>
          </div>
          <ul className="mx-auto mt-14 flex max-w-3xl flex-wrap justify-center gap-2">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  to={`/services/${s.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-navy-100 bg-white px-4 py-2 text-sm font-medium text-navy-800 hover:border-brand-400 hover:text-brand-700"
                >
                  {s.navLabel} <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
