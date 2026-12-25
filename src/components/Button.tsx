import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'

interface ButtonProps {
  variant?: 'primary' | 'ghost'
  className?: string
  children: ReactNode
  to?: string
  href?: string
  external?: boolean
  onClick?: () => void
  type?: 'button' | 'submit'
  disabled?: boolean
  ariaLabel?: string
}

export function Button({ variant = 'primary', className, children, to, href, external, onClick, type = 'button', disabled, ariaLabel }: ButtonProps) {
  const cls = cn('btn', variant === 'primary' ? 'btn-primary' : 'btn-ghost', className)
  if (to) return <Link to={to} className={cls} aria-label={ariaLabel}>{children}</Link>
  if (href) {
    return (
      <a href={href} className={cls} aria-label={ariaLabel} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {children}
      </a>
    )
  }
  return <button type={type} onClick={onClick} disabled={disabled} className={cls} aria-label={ariaLabel}>{children}</button>
}
