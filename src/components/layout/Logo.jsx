import { Link } from 'react-router-dom'

/**
 * Lamamda brand lockup — PNG mark paired with the Lamamda wordmark.
 * Inherits text colour for the wordmark.
 */
export default function Logo({ className = '', onClick }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="Lamamda — home"
      className={`inline-flex shrink-0 items-center gap-2.5 ${className}`}
    >
      <img
        src={`${import.meta.env.BASE_URL}lamamda_logo.png`}
        alt=""
        className="h-9 w-9 shrink-0 rounded-full object-cover"
        aria-hidden="true"
      />
      <span className="text-[1.65rem] font-extrabold leading-none tracking-[-0.055em]">
        Lamamda
      </span>
    </Link>
  )
}
