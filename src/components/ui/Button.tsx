import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router'
import { cn } from '@/lib/cn'

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'light' | 'whatsapp' | 'outline-light'
type Size = 'sm' | 'md' | 'lg'

const base =
  'group/btn relative inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-all duration-200 ease-out disabled:cursor-not-allowed disabled:opacity-60 select-none'

const variants: Record<Variant, string> = {
  primary:
    'bg-navy-900 text-white shadow-[0_10px_30px_-12px_rgb(16_36_72/0.6)] hover:bg-brand-600 hover:shadow-glow active:translate-y-px',
  secondary: 'bg-brand-600 text-white shadow-glow hover:bg-brand-700 active:translate-y-px',
  outline:
    'border border-navy-200 bg-white/70 text-navy-900 backdrop-blur hover:border-brand-500 hover:text-brand-700 active:translate-y-px',
  'outline-light': 'border border-white/25 bg-white/5 text-white hover:bg-white/15 active:translate-y-px',
  ghost: 'text-navy-900 hover:bg-navy-50',
  light: 'bg-white text-navy-900 hover:bg-cyan-300 active:translate-y-px',
  whatsapp:
    'bg-[#168a4a] text-white shadow-[0_10px_30px_-12px_rgb(22_138_74/0.7)] hover:bg-[#127a40] active:translate-y-px',
}

const sizes: Record<Size, string> = {
  sm: 'h-10 px-4 text-sm',
  md: 'h-12 px-6 text-[0.95rem]',
  lg: 'h-14 px-7 text-base',
}

interface CommonProps {
  children: ReactNode
  variant?: Variant
  size?: Size
  className?: string
}

type ButtonLinkProps = CommonProps & {
  /** Internal route */
  to?: string
  /** External / tel / mailto link */
  href?: string
  /** Open href in a new tab */
  external?: boolean
  'aria-label'?: string
  onClick?: () => void
}

/** Link styled as a button. Use `to` for internal routes and `href` for external / tel / mailto links. */
export function ButtonLink({ children, variant = 'primary', size = 'md', className, to, href, external, onClick, ...rest }: ButtonLinkProps) {
  const classes = cn(base, variants[variant], sizes[size], className)
  if (to) {
    return (
      <Link to={to} className={classes} aria-label={rest['aria-label']} onClick={onClick}>
        {children}
      </Link>
    )
  }
  return (
    <a
      href={href}
      className={classes}
      aria-label={rest['aria-label']}
      onClick={onClick}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  )
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  ...props
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {children}
    </button>
  )
}
