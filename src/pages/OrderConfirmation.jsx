import { Link, useParams } from 'react-router-dom'
import { Check, Package, Truck } from 'lucide-react'
import { useStore } from '../store/StoreContext'
import { formatDate, formatPrice, toFa } from '../lib/format'

export default function OrderConfirmation() {
  const { id } = useParams()
  const { orders } = useStore()
  const order = orders.find((item) => item.id === id)

  if (!order) {
    return (
      <div className="rounded-[26px] border border-white/[0.06] bg-graphite/30 px-6 py-20 text-center">
        <p className="text-sm text-ink">این سفارش پیدا نشد.</p>
        <Link to="/shop" className="btn-gold mt-5 h-10 px-5 text-[11px]">
          بازگشت به فروشگاه
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl pb-4">
      <div className="flex flex-col items-center rounded-[26px] border border-white/[0.06] bg-graphite/30 px-6 py-10 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-gold/15 text-gold animate-pop">
          <Check size={28} />
        </span>
        <h1 className="mt-5 text-xl font-semibold">سفارش شما ثبت شد</h1>
        <p className="mt-2 text-xs leading-6 text-ink-soft">
          شماره سفارش: <span className="text-gold">{order.id}</span>
          <br />
          {formatDate(order.createdAt)} — وضعیت: {order.status}
        </p>
      </div>

      <div className="mt-4 rounded-[24px] border border-white/[0.06] bg-surface p-5">
        <h2 className="mb-4 text-sm font-semibold">اقلام سفارش</h2>
        <ul className="flex flex-col gap-3">
          {order.items.map((item) => (
            <li key={`${item.id}-${item.size}-${item.color}`} className="flex items-center gap-3">
              <span className="size-14 shrink-0 overflow-hidden rounded-xl bg-[#1d1d1d]">
                <img src={item.image} alt={item.name} className="size-full object-cover" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[11px] text-ink">{item.name}</span>
                <span className="mt-0.5 block text-[10px] text-ink-soft">
                  {item.color} · {item.size} · {toFa(item.qty)} عدد
                </span>
              </span>
              <span className="text-[11px] text-gold">{formatPrice(item.price * item.qty)}</span>
            </li>
          ))}
        </ul>

        <dl className="mt-4 flex flex-col gap-2 border-t border-white/[0.07] pt-4 text-xs">
          <div className="flex items-center justify-between">
            <dt className="text-ink-soft">جمع کالاها</dt>
            <dd>{formatPrice(order.totals.subtotal)}</dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="text-ink-soft">هزینه ارسال</dt>
            <dd>{order.totals.shipping === 0 ? 'رایگان' : formatPrice(order.totals.shipping)}</dd>
          </div>
          <div className="flex items-center justify-between text-sm font-semibold">
            <dt>مبلغ کل</dt>
            <dd className="text-gold">{formatPrice(order.totals.total)}</dd>
          </div>
        </dl>
      </div>

      <div className="mt-4 rounded-[24px] border border-white/[0.06] bg-graphite/30 p-5">
        <h2 className="mb-3 text-sm font-semibold">اطلاعات ارسال</h2>
        <p className="text-[11px] leading-6 text-ink-soft">
          {order.customer.fullName} — {order.customer.mobile}
          <br />
          {order.customer.province}، {order.customer.city}، {order.customer.address}
          <br />
          کد پستی: {order.customer.postalCode}
        </p>
        <div className="mt-4 flex flex-wrap gap-3 text-[11px] text-ink-soft">
          <span className="flex items-center gap-1.5">
            <Package size={13} className="text-gold" />
            بسته‌بندی و آماده‌سازی
          </span>
          <span className="flex items-center gap-1.5">
            <Truck size={13} className="text-gold" />
            ارسال ۲ تا ۴ روز کاری
          </span>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-2 sm:flex-row">
        <Link to="/orders" className="btn-gold h-11 flex-1 text-xs">
          پیگیری سفارش
        </Link>
        <Link to="/shop" className="btn-outline h-11 flex-1 text-xs">
          ادامه خرید
        </Link>
      </div>
    </div>
  )
}
