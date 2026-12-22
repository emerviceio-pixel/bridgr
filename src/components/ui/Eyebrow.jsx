/**
 * Small uppercase section label with a hairline rule.
 * `theme="dark"` is for use on dark backgrounds.
 */
export default function Eyebrow({ children, theme = 'light', className = '' }) {
  const onDark = theme === 'dark'

  return (
    <p
      className={`flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] ${
        onDark ? 'text-champagne-300' : 'text-champagne-600'
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className={`h-px w-8 ${onDark ? 'bg-champagne-300/70' : 'bg-champagne-500/70'}`}
      />
      {children}
    </p>
  )
}
