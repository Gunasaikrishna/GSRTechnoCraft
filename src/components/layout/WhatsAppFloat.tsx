import { whatsappLink } from '@/config/site'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'

/** Floating WhatsApp button, visible on every page. */
export function WhatsAppFloat() {
  return (
    <div className="fixed right-4 bottom-4 z-30 sm:right-6 sm:bottom-6">
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with GSR Technocraft on WhatsApp (opens in a new tab)"
        aria-describedby="wa-tooltip"
        className="group peer relative flex size-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_12px_30px_-8px_rgb(22_138_74/0.65)] transition-transform duration-200 hover:scale-105 focus-visible:scale-105 sm:size-[60px]"
      >
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-[#25d366]" aria-hidden="true" />
        <WhatsAppIcon className="relative size-7 sm:size-8" />
      </a>
      <span
        id="wa-tooltip"
        role="tooltip"
        className="pointer-events-none absolute top-1/2 right-full mr-3 hidden -translate-y-1/2 translate-x-1 rounded-xl bg-navy-900 px-3.5 py-2 text-sm font-medium whitespace-nowrap text-white opacity-0 shadow-lift transition-all duration-200 peer-hover:translate-x-0 peer-hover:opacity-100 peer-focus-visible:translate-x-0 peer-focus-visible:opacity-100 sm:block"
      >
        Chat with us on WhatsApp
      </span>
    </div>
  )
}
