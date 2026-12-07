import { site } from '@/config/site'
import { cn } from '@/lib/cn'

/** The supplied GSR Technocraft logo (cropped, background removed, never redrawn or stretched). */
export function Logo({ className, eager }: { className?: string; eager?: boolean }) {
  return (
    <img
      src={site.logo.horizontal}
      srcSet={`${site.logo.horizontalSmall} 233w, ${site.logo.horizontal} 465w`}
      sizes="200px"
      width={465}
      height={128}
      alt="GSR Technocraft – IT | AI | ALL PROJECTS"
      className={cn('h-auto w-[168px] sm:w-[196px]', className)}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : undefined}
    />
  )
}
