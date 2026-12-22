import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const base =
  'group inline-flex items-center justify-center gap-2.5 rounded-full font-semibold tracking-[-0.01em] transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60'

const variants = {
  primary: 'bg-forest-900 text-ivory-50 hover:bg-forest-700',
  champagne: 'bg-champagne-400 text-forest-950 hover:bg-champagne-300',
  light: 'bg-ivory-50 text-forest-950 hover:bg-white',
  outline:
    'border border-forest-900/25 text-forest-900 hover:border-forest-900 hover:bg-forest-900 hover:text-ivory-50',
  outlineLight:
    'border border-ivory-50/35 text-ivory-50 hover:border-ivory-50 hover:bg-ivory-50 hover:text-forest-950',
}

const sizes = {
  sm: 'px-5 py-2.5 text-xs',
  md: 'px-6 py-3.5 text-sm',
  lg: 'px-7 py-4 text-sm sm:text-[15px]',
}

export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  icon: Icon = ArrowRight,
  iconPosition = 'right',
  hideIcon = false,
  iconClassName = '',
  className = '',
  ...rest
}) {
  const classes = `${base} ${variants[variant] ?? variants.primary} ${
    sizes[size] ?? sizes.md
  } ${className}`

  const defaultMotion =
    iconPosition === 'left'
      ? 'transition-transform duration-300 group-hover:-translate-x-1'
      : 'transition-transform duration-300 group-hover:translate-x-1'

  const content = (
    <>
      {!hideIcon && iconPosition === 'left' && (
        <Icon
          className={`h-4 w-4 shrink-0 ${iconClassName || defaultMotion}`}
          aria-hidden="true"
        />
      )}
      <span>{children}</span>
      {!hideIcon && iconPosition === 'right' && (
        <Icon
          className={`h-4 w-4 shrink-0 ${iconClassName || defaultMotion}`}
          aria-hidden="true"
        />
      )}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  )
}
