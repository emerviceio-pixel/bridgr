import { Link } from 'react-router-dom'

/**
 * bridgr brand lockup — a rising sun above an arch (the "bridge"),
 * paired with a tightly tracked lowercase wordmark. Inherits text colour.
 */
export default function Logo({ className = '', onClick }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="bridgr — home"
      className={`inline-flex shrink-0 items-center gap-2.5 ${className}`}
    >
      <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
        <rect
          x="0.75"
          y="0.75"
          width="38.5"
          height="38.5"
          rx="2.5"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
        <circle cx="20" cy="12.5" r="3.6" className="fill-champagne-400" />
        <path
          d="M8.5 28c2-7.2 6.2-11.5 11.5-11.5S31.5 20.8 33.5 28"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M8.5 32h23"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-[1.65rem] font-extrabold leading-none tracking-[-0.055em]">
        bridgr
      </span>
    </Link>
  )
}
