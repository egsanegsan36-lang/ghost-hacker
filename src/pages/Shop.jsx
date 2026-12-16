import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { CATEGORIES, categoryName, productsByCategory } from '../data/products'
import ProductCard from '../components/product/ProductCard'
import FilterPanel from '../components/shop/FilterPanel'
import { cx, discountPercent, formatNumber } from '../lib/format'

const PRICE_LIMIT = 7000000
const SORTS = [
  { id: 'newest', label: 'جدیدترین' },
  { id: 'popular', label: 'محبوب‌ترین' },
  { id: 'price-asc', label: 'ارزان‌ترین' },
  { id: 'price-desc', label: 'گران‌ترین' },
  { id: 'discount', label: 'بیشترین تخفیف' }
]

const normalize = (text) =>
  String(text || '')
    .replace(/[ىي]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .toLowerCase()
    .trim()

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') || ''
  const category = params.get('category') || 'all'
  const sort = params.get('sort') || 'newest'

  const [sizes, setSizes] = useState([])
  const [colors, setColors] = useState([])
  const [maxPrice, setMaxPrice] = useState(PRICE_LIMIT)
  const [inStockOnly, setInStockOnly] = useState(false)
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState(query)

  useEffect(() => setSearchTerm(query), [query])

  const update = (patch) => {
    const next = new URLSearchParams(params)
    Object.entries(patch).forEach(([key, value]) => {
      if (!value || value === 'all') next.delete(key)
      else next.set(key, value)
    })
    setParams(next, { replace: true })
  }

  const resetFilters = () => {
    setSizes([])
    setColors([])
    setMaxPrice(PRICE_LIMIT)
    setInStockOnly(false)
  }

  const activeCount =
    sizes.length + colors.length + (inStockOnly ? 1 : 0) + (maxPrice < PRICE_LIMIT ? 1 : 0)

  const products = useMemo(() => {
    let list = productsByCategory(category)
    const term = normalize(query)
    if (term) {
      list = list.filter((product) =>
        normalize(`${product.name} ${product.subtitle} ${product.description}`).includes(term)
      )
    }
    if (sizes.length) list = list.filter((product) => product.sizes.some((s) => sizes.includes(s)))
    if (colors.length)
      list = list.filter((product) => product.colors.some((c) => colors.includes(c.name)))
    if (maxPrice < PRICE_LIMIT) list = list.filter((product) => product.price <= maxPrice)
    if (inStockOnly) list = list.filter((product) => product.inStock)

    const sorted = [...list]
    switch (sort) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price)
        break
      case 'popular':
        sorted.sort((a, b) => b.popularity - a.popularity)
        break
      case 'discount':
        sorted.sort(
          (a, b) =>
            discountPercent(b.price, b.oldPrice) - discountPercent(a.price, a.oldPrice)
        )
        break
      default:
        sorted.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    }
    return sorted
  }, [category, query, sizes, colors, maxPrice, inStockOnly, sort])

  const title = category === 'all' ? 'همه محصولات' : categoryName(category)

  const submitSearch = (event) => {
    event.preventDefault()
    update({ q: searchTerm.trim() })
  }

  return (
    <div className="pb-4">
      <div className="mb-6">
        <p className="eyebrow">فروشگاه میلانوشاپ</p>
        <h1 className="mt-2 text-2xl font-semibold sm:text-3xl">{title}</h1>
        <p className="mt-2 text-xs text-ink-soft">
          {formatNumber(products.length)} محصول
          {query ? ` برای «${query}»` : ''}
        </p>
      </div>

      <form onSubmit={submitSearch} className="relative mb-4 lg:hidden">
        <Search
          size={16}
          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink-soft"
        />
        <input
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          type="search"
          placeholder="جستجوی محصولات..."
          aria-label="جستجوی محصولات"
          className="h-11 w-full rounded-full border border-white/10 bg-[#1b1b1b] pe-4 ps-11 text-xs outline-none focus:border-gold/60"
        />
      </form>

      <div className="no-scrollbar -mx-1 mb-5 flex gap-2 overflow-x-auto px-1 pb-1">
        <button
          type="button"
          onClick={() => update({ category: 'all' })}
          className={cx(
            'shrink-0 rounded-full border px-4 py-2 text-[11px] transition',
            category === 'all'
              ? 'border-gold bg-gold font-semibold text-[#241a0f]'
              : 'border-white/10 bg-[#1c1c1c] text-ink-soft hover:border-gold/50 hover:text-ink'
          )}
        >
          همه
        </button>
        {CATEGORIES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => update({ category: item.id })}
            className={cx(
              'shrink-0 rounded-full border px-4 py-2 text-[11px] transition',
              category === item.id
                ? 'border-gold bg-gold font-semibold text-[#241a0f]'
                : 'border-white/10 bg-[#1c1c1c] text-ink-soft hover:border-gold/50 hover:text-ink'
            )}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setFiltersOpen(true)}
            className="btn-outline h-10 gap-2 px-4 text-[11px] lg:hidden"
          >
            <SlidersHorizontal size={14} />
            فیلترها
            {activeCount > 0 && (
              <span className="grid size-4 place-items-center rounded-full bg-gold text-[9px] font-bold text-[#241a0f]">
                {formatNumber(activeCount)}
              </span>
            )}
          </button>
          {activeCount > 0 && (
            <button
              type="button"
              onClick={resetFilters}
              className="hidden text-[11px] text-ink-soft transition hover:text-gold lg:block"
            >
              پاک کردن فیلترها
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden text-[11px] text-ink-soft sm:block">مرتب‌سازی:</span>
          <select
            value={sort}
            onChange={(event) => update({ sort: event.target.value })}
            aria-label="مرتب‌سازی محصولات"
            className="h-10 rounded-full border border-white/10 bg-[#1c1c1c] px-3 text-[11px] text-ink outline-none focus:border-gold/60"
          >
            {SORTS.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="lg:grid lg:grid-cols-[1fr_248px] lg:gap-6">
        <div>
          {products.length === 0 ? (
            <div className="rounded-[24px] border border-white/[0.06] bg-graphite/30 px-6 py-16 text-center">
              <p className="text-sm text-ink">محصولی با این مشخصات پیدا نشد.</p>
              <p className="mt-2 text-xs text-ink-soft">
                فیلترها را تغییر دهید یا عبارت دیگری جستجو کنید.
              </p>
              <button
                type="button"
                onClick={() => {
                  resetFilters()
                  update({ q: '', category: 'all' })
                }}
                className="btn-gold mt-5 h-10 px-5 text-[11px]"
              >
                نمایش همه محصولات
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-24 rounded-[22px] border border-white/[0.06] bg-graphite/30 p-4">
            <FilterPanel
              sizes={sizes}
              setSizes={setSizes}
              colors={colors}
              setColors={setColors}
              maxPrice={maxPrice}
              setMaxPrice={setMaxPrice}
              priceLimit={PRICE_LIMIT}
              inStockOnly={inStockOnly}
              setInStockOnly={setInStockOnly}
              onReset={resetFilters}
              activeCount={activeCount}
            />
          </div>
        </aside>
      </div>

      {filtersOpen && (
        <div
          className="fixed inset-0 z-[75] flex items-end bg-black/70 backdrop-blur-sm lg:hidden"
          onClick={() => setFiltersOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="فیلتر محصولات"
        >
          <div
            className="max-h-[85vh] w-full overflow-y-auto rounded-t-[28px] border border-white/10 bg-surface p-5 animate-fade-up"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-semibold">فیلتر محصولات</h2>
              <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                aria-label="بستن"
                className="icon-btn size-9"
              >
                <X size={16} />
              </button>
            </div>
            <FilterPanel
              sizes={sizes}
              setSizes={setSizes}
              colors={colors}
              setColors={setColors}
              maxPrice={maxPrice}
              setMaxPrice={setMaxPrice}
              priceLimit={PRICE_LIMIT}
              inStockOnly={inStockOnly}
              setInStockOnly={setInStockOnly}
              onReset={resetFilters}
              activeCount={activeCount}
            />
            <button
              type="button"
              onClick={() => setFiltersOpen(false)}
              className="btn-gold mt-6 h-12 w-full text-xs"
            >
              نمایش {formatNumber(products.length)} محصول
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
