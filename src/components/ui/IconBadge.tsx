import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/cn'

/** Rounded gradient tile that holds an icon. */
export function IconBadge({ icon: Icon, className, dark }: { icon: LucideIcon; className?: string; dark?: boolean }) {
  return (
    <span
      className={cn(
        'relative inline-flex size-12 shrink-0 items-center justify-center rounded-2xl transition-colors duration-300',
        dark
          ? 'bg-white/10 text-cyan-300 ring-1 ring-white/15'
          : 'bg-gradient-to-br from-brand-50 to-cyan-300/25 text-brand-600 ring-1 ring-brand-100',
        className,
      )}
    >
      <Icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
    </span>
  )
}
