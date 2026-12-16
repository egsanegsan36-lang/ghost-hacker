import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Package, Search } from 'lucide-react'
import { useStore } from '../store/StoreContext'
import { formatDate, formatPrice } from '../lib/format'

const STEPS = ['ثبت سفارش', 'آماده‌سازی', 'ارسال', 'تحویل']

export default function OrderTracking() {
  const { orders } = useStore()
  const [term, setTerm] = useState('')
  const [result, setResult] = useState(null)
  const [searched, setSearched] = useState(false)

  const submit = (event) => {
    event.preventDefault()
    const found = orders.find(
      (order) => order.id.toLowerCase() === term.trim().toLowerCase()
    )
    setResult(found || null)
    setSearched(true)
  }

  return (
    <div className="mx-auto max-w-2xl pb-4">
      <div className="mb-6 text-center">
        <p className="eyebrow">پیگیری</p>
        <h1 className="mt-2 text-2xl font-semibold">پیگیری سفارش</h1>
        <p className="mt-2 text-xs text-ink-soft">
          شماره سفارش خود را وارد کنید تا وضعیت آن را ببینید.
        </p>
      </div>

      <form onSubmit={submit} className="relative mb-5">
        <Search
          size={16}
          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink-soft"
        />
        <input
          value={term}
          onChange={(event) => setTerm(event.target.value)}
          placeholder="مثلاً MS-123456"
          aria-label="شماره سفارش"
          className="h-12 w-full rounded-full border border-white/10 bg-[#1b1b1b] pe-4 ps-11 text-xs text-ink outline-none focus:border-gold/60"
        />
        <button type="submit" className="btn-gold absolute left-1.5 top-1.5 h-9 px-4 text-[11px]">
          جستجو
        </button>
      </form>

      {searched && !result && (
        <p className="rounded-2xl border border-white/10 bg-graphite/30 px-4 py-6 text-center text-xs text-ink-soft">
          سفارشی با این شماره پیدا نشد.
        </p>
      )}

      {result && (
        <div className="rounded-[24px] border border-white/[0.06] bg-surface p-5">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold">{result.id}</p>
              <p className="mt-1 text-[10px] text-ink-soft">{formatDate(result.createdAt)}</p>
            </div>
            <span className="rounded-full bg-gold/15 px-3 py-1 text-[10px] text-gold">
              {result.status}
            </span>
          </div>

          <ol className="flex items-center justify-between gap-1">
            {STEPS.map((step, index) => (
              <li key={step} className="flex flex-1 flex-col items-center gap-1.5">
                <span
                  className={
                    index === 0
                      ? 'grid size-6 place-items-center rounded-full bg-gold text-[9px] font-bold text-[#241a0f]'
                      : 'grid size-6 place-items-center rounded-full border border-white/15 text-[9px] text-ink-soft'
                  }
                >
                  {index + 1}
                </span>
                <span className="text-[9px] text-ink-soft">{step}</span>
              </li>
            ))}
          </ol>

          <ul className="mt-4 flex flex-col gap-2 border-t border-white/[0.07] pt-4">
            {result.items.map((item) => (
              <li key={`${item.id}-${item.size}`} className="flex items-center justify-between gap-2 text-[11px]">
                <span className="truncate text-ink-soft">
                  {item.name} × {item.qty}
                </span>
                <span className="shrink-0 text-ink">{formatPrice(item.price * item.qty)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 flex items-center justify-between border-t border-white/[0.07] pt-3 text-xs font-semibold">
            <span>مبلغ کل</span>
            <span className="text-gold">{formatPrice(result.totals.total)}</span>
          </p>
        </div>
      )}

      {orders.length > 0 && (
        <div className="mt-6">
          <h2 className="mb-3 text-sm font-semibold">سفارش‌های اخیر</h2>
          <ul className="flex flex-col gap-2">
            {orders.map((order) => (
              <li
                key={order.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-white/[0.06] bg-graphite/30 px-3 py-3"
              >
                <div>
                  <p className="text-[11px] text-ink">{order.id}</p>
                  <p className="mt-0.5 text-[10px] text-ink-soft">{formatDate(order.createdAt)}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[11px] text-gold">{formatPrice(order.totals.total)}</span>
                  <Link
                    to={`/order/${order.id}`}
                    className="text-[10px] text-ink-soft transition hover:text-gold"
                  >
                    جزئیات
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {orders.length === 0 && !searched && (
        <div className="flex flex-col items-center rounded-[24px] border border-white/[0.06] bg-graphite/30 px-6 py-12 text-center">
          <span className="grid size-14 place-items-center rounded-full bg-gold/10 text-gold">
            <Package size={22} strokeWidth={1.6} />
          </span>
          <p className="mt-4 text-xs text-ink-soft">هنوز سفارشی ثبت نکرده‌اید.</p>
          <Link to="/shop" className="btn-gold mt-4 h-10 px-5 text-[11px]">
            شروع خرید
          </Link>
        </div>
      )}
    </div>
  )
}
