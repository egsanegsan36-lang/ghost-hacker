import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, ShoppingBag, Trash2, Truck } from 'lucide-react'
import { useStore } from '../store/StoreContext'
import { QuantityStepper } from '../components/product/Options'
import { FREE_SHIPPING_THRESHOLD } from '../data/site'
import { cx, formatNumber, formatPrice, toFa } from '../lib/format'

export default function Cart() {
  const { cartItems, totals, setQuantity, removeFromCart, updateCartItem, cartCount } = useStore()
  const navigate = useNavigate()

  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-[26px] border border-white/[0.06] bg-graphite/30 px-6 py-20 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-gold/10 text-gold">
          <ShoppingBag size={26} strokeWidth={1.5} />
        </span>
        <h1 className="mt-5 text-lg font-semibold">سبد خرید شما خالی است</h1>
        <p className="mt-2 max-w-sm text-xs leading-6 text-ink-soft">
          محصولات مورد علاقه‌تان را انتخاب کنید و به سبد خرید اضافه کنید.
        </p>
        <Link to="/shop" className="btn-gold mt-6 h-11 px-6 text-xs">
          رفتن به فروشگاه
        </Link>
      </div>
    )
  }

  const progress = Math.min((totals.subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100)

  return (
    <div className="pb-4">
      <div className="mb-6">
        <p className="eyebrow">سبد خرید</p>
        <h1 className="mt-2 text-2xl font-semibold sm:text-3xl">
          {toFa(cartCount)} کالا در سبد شما
        </h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_340px] lg:items-start">
        <div className="flex flex-col gap-3">
          {totals.freeShippingRemaining > 0 && (
            <div className="rounded-[20px] border border-gold/20 bg-gold/[0.06] p-4">
              <p className="flex items-center gap-2 text-[11px] text-ink">
                <Truck size={14} className="text-gold" />
                {formatPrice(totals.freeShippingRemaining)} تا ارسال رایگان باقی مانده است.
              </p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-l from-[#DCBB84] to-[#BE9559] transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {cartItems.map((item) => {
            const product = item.product
            return (
              <article
                key={item.key}
                className="flex gap-3 rounded-[22px] border border-white/[0.06] bg-graphite/30 p-3 sm:gap-4 sm:p-4"
              >
                <Link
                  to={`/product/${product.id}`}
                  className="size-24 shrink-0 overflow-hidden rounded-2xl bg-[#1d1d1d] sm:size-28"
                >
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="size-full object-cover"
                  />
                </Link>

                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <Link
                        to={`/product/${product.id}`}
                        className="block truncate text-sm font-medium transition hover:text-gold"
                      >
                        {product.name}
                      </Link>
                      <p className="mt-0.5 truncate text-[11px] text-ink-soft">{product.subtitle}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.key)}
                      aria-label="حذف از سبد"
                      className="text-ink-soft transition hover:text-red-300"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <label className="flex items-center gap-1.5 text-[10px] text-ink-soft">
                      سایز
                      <select
                        value={item.size}
                        onChange={(event) =>
                          updateCartItem(item.key, { size: event.target.value })
                        }
                        className="rounded-lg border border-white/10 bg-[#1f1f1f] px-2 py-1 text-[10px] text-ink outline-none focus:border-gold/60"
                      >
                        {product.sizes.map((size) => (
                          <option key={size} value={size}>
                            {size}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="flex items-center gap-1.5 text-[10px] text-ink-soft">
                      رنگ
                      <select
                        value={item.color}
                        onChange={(event) =>
                          updateCartItem(item.key, { color: event.target.value })
                        }
                        className="rounded-lg border border-white/10 bg-[#1f1f1f] px-2 py-1 text-[10px] text-ink outline-none focus:border-gold/60"
                      >
                        {product.colors.map((color) => (
                          <option key={color.name} value={color.name}>
                            {color.name}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-2 pt-1">
                    <QuantityStepper
                      value={item.qty}
                      onChange={(qty) => setQuantity(item.key, qty)}
                    />
                    <span className="text-sm font-semibold text-gold">
                      {formatPrice(product.price * item.qty)}
                    </span>
                  </div>
                </div>
              </article>
            )
          })}

          <Link
            to="/shop"
            className="mt-1 inline-flex w-fit items-center gap-1.5 text-[11px] text-ink-soft transition hover:text-gold"
          >
            <ArrowLeft size={13} />
            ادامه خرید
          </Link>
        </div>

        <aside className="rounded-[24px] border border-white/[0.06] bg-surface p-5 lg:sticky lg:top-24">
          <h2 className="mb-4 text-sm font-semibold">خلاصه سفارش</h2>
          <dl className="flex flex-col gap-3 text-xs">
            <div className="flex items-center justify-between">
              <dt className="text-ink-soft">جمع کالاها</dt>
              <dd>{formatPrice(totals.subtotal)}</dd>
            </div>
            {totals.discount > 0 && (
              <div className="flex items-center justify-between text-gold">
                <dt>تخفیف</dt>
                <dd>{formatPrice(totals.discount)}</dd>
              </div>
            )}
            <div className="flex items-center justify-between">
              <dt className="text-ink-soft">هزینه ارسال</dt>
              <dd>{totals.shipping === 0 ? 'رایگان' : formatPrice(totals.shipping)}</dd>
            </div>
            <div className="my-1 h-px bg-white/[0.07]" />
            <div className="flex items-center justify-between text-sm font-semibold">
              <dt>مبلغ قابل پرداخت</dt>
              <dd className="text-gold">{formatPrice(totals.total)}</dd>
            </div>
          </dl>

          <button
            type="button"
            onClick={() => navigate('/checkout')}
            className={cx('btn-gold mt-5 h-12 w-full text-xs')}
          >
            ادامه و پرداخت
          </button>
          <p className="mt-3 text-center text-[10px] text-ink-soft">
            {formatNumber(cartCount)} کالا — ارسال سریع و امن
          </p>
        </aside>
      </div>
    </div>
  )
}
