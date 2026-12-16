import { ALL_COLORS, ALL_SIZES } from '../../data/products'
import { formatNumber } from '../../lib/format'
import { cx } from '../../lib/format'

export default function FilterPanel({
  sizes,
  setSizes,
  colors,
  setColors,
  maxPrice,
  setMaxPrice,
  priceLimit,
  inStockOnly,
  setInStockOnly,
  onReset,
  activeCount
}) {
  const toggle = (list, setList, value) =>
    setList(list.includes(value) ? list.filter((item) => item !== value) : [...list, value])

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold">فیلترها</h2>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={onReset}
            className="text-[11px] text-gold transition hover:underline"
          >
            پاک کردن ({formatNumber(activeCount)})
          </button>
        )}
      </div>

      <div>
        <h3 className="mb-3 text-xs font-medium text-ink">سایز</h3>
        <div className="flex flex-wrap gap-2">
          {ALL_SIZES.map((size) => {
            const active = sizes.includes(size)
            return (
              <button
                key={size}
                type="button"
                onClick={() => toggle(sizes, setSizes, size)}
                aria-pressed={active}
                className={cx(
                  'min-w-[40px] rounded-xl border px-2.5 py-1.5 text-[11px] transition',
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

      <div>
        <h3 className="mb-3 text-xs font-medium text-ink">رنگ</h3>
        <div className="flex flex-wrap gap-2">
          {ALL_COLORS.map((color) => {
            const active = colors.includes(color.name)
            return (
              <button
                key={color.name}
                type="button"
                onClick={() => toggle(colors, setColors, color.name)}
                aria-label={color.name}
                aria-pressed={active}
                title={color.name}
                className={cx(
                  'grid size-8 place-items-center rounded-full border transition',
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

      <div>
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-xs font-medium text-ink">حداکثر قیمت</h3>
          <span className="text-[11px] text-gold">{formatNumber(maxPrice)} تومان</span>
        </div>
        <input
          type="range"
          min={500000}
          max={priceLimit}
          step={100000}
          value={maxPrice}
          onChange={(event) => setMaxPrice(Number(event.target.value))}
          aria-label="حداکثر قیمت"
          className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-soft accent-gold"
        />
      </div>

      <label className="flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-white/[0.06] bg-[#1c1c1c] px-3 py-2.5">
        <span className="text-xs text-ink">فقط کالاهای موجود</span>
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(event) => setInStockOnly(event.target.checked)}
          className="size-4 accent-[#C6A16B]"
        />
      </label>
    </div>
  )
}
