import { discountPercent, formatPrice } from '../../lib/format'

export default function Price({ value, oldValue, size = 'md', className = '', showDiscount = false }) {
  const discount = discountPercent(value, oldValue)
  const sizes = {
    sm: { now: 'text-[13px]', old: 'text-[11px]' },
    md: { now: 'text-sm', old: 'text-xs' },
    lg: { now: 'text-2xl', old: 'text-sm' },
    xl: { now: 'text-3xl', old: 'text-base' }
  }[size]

  return (
    <div className={`flex flex-wrap items-center gap-x-2 gap-y-1 ${className}`}>
      <span className={`font-semibold text-gold ${sizes.now}`}>{formatPrice(value)}</span>
      {oldValue && oldValue > value && (
        <span className={`text-ink-soft/70 line-through ${sizes.old}`}>{formatPrice(oldValue)}</span>
      )}
      {showDiscount && discount > 0 && (
        <span className="rounded-full bg-gold/15 px-2 py-0.5 text-[10px] font-medium text-gold">
          {`${new Intl.NumberFormat('fa-IR').format(discount)}٪ تخفیف`}
        </span>
      )}
    </div>
  )
}
