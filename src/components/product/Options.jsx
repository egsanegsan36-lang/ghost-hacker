import { cx } from '../../lib/format'

export function ColorPicker({ colors, value, onChange, label = 'رنگ' }) {
  return (
    <div>
      <div className="mb-2 flex items-center gap-2">
        <span className="text-xs text-ink-soft">{label}</span>
        <span className="text-xs font-medium text-ink">{value}</span>
      </div>
      <div className="flex items-center gap-2.5">
        {colors.map((color) => {
          const active = value === color.name
          return (
            <button
              key={color.name}
              type="button"
              onClick={() => onChange(color.name)}
              aria-label={color.name}
              aria-pressed={active}
              className={cx(
                'grid size-8 place-items-center rounded-full border transition duration-300',
                active ? 'border-gold' : 'border-white/15 hover:border-white/40'
              )}
            >
              <span
                className="size-[22px] rounded-full ring-1 ring-inset ring-black/20"
                style={{ backgroundColor: color.hex }}
              />
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function SizePicker({ sizes, value, onChange, className = '', label = 'سایز' }) {
  return (
    <div className={className}>
      <div className="mb-2 flex items-center gap-2">
        <span className="text-xs text-ink-soft">{label}</span>
        <span className="text-xs font-medium text-ink">{value}</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => {
          const active = value === size
          return (
            <button
              key={size}
              type="button"
              onClick={() => onChange(size)}
              aria-pressed={active}
              className={cx(
                'min-w-[42px] rounded-xl border px-3 py-2 text-xs transition duration-300',
                active
                  ? 'border-gold bg-gold font-semibold text-[#241a0f]'
                  : 'border-white/10 bg-[#1f1f1f] text-ink-soft hover:border-gold/50 hover:text-ink'
              )}
            >
              {size}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function QuantityStepper({ value, onChange, min = 1, max = 10 }) {
  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#1f1f1f] p-1">
      <button
        type="button"
        onClick={() => onChange(Math.min(value + 1, max))}
        disabled={value >= max}
        aria-label="افزودن تعداد"
        className="grid size-8 place-items-center rounded-full text-ink transition hover:bg-soft disabled:opacity-40"
      >
        +
      </button>
      <span className="w-8 text-center text-sm font-medium tabular-nums">
        {new Intl.NumberFormat('fa-IR').format(value)}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.max(value - 1, min))}
        disabled={value <= min}
        aria-label="کاهش تعداد"
        className="grid size-8 place-items-center rounded-full text-ink transition hover:bg-soft disabled:opacity-40"
      >
        −
      </button>
    </div>
  )
}
