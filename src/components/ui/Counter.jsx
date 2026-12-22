import useCountUp from '../../hooks/useCountUp'

export default function Counter({
  value,
  decimals = 0,
  suffix = '',
  suffixClassName = '',
  duration = 1.8,
  className = '',
}) {
  const { ref, display } = useCountUp(value, { decimals, duration })

  return (
    <span ref={ref} className={className}>
      {display}
      {suffix && <span className={suffixClassName}>{suffix}</span>}
    </span>
  )
}
