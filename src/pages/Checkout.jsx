import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CreditCard, Lock, ShoppingBag, Wallet } from 'lucide-react'
import { useStore } from '../store/StoreContext'
import { PROVINCES } from '../data/site'
import { cx, formatPrice, toFa } from '../lib/format'

const toEn = (value) => String(value).replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))

const EMPTY_FORM = {
  fullName: '',
  mobile: '',
  province: '',
  city: '',
  address: '',
  postalCode: '',
  note: ''
}

export default function Checkout() {
  const { cartItems, totals, placeOrder } = useStore()
  const navigate = useNavigate()
  const [form, setForm] = useState(EMPTY_FORM)
  const [payment, setPayment] = useState('online')
  const [errors, setErrors] = useState({})

  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-[26px] border border-white/[0.06] bg-graphite/30 px-6 py-20 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-gold/10 text-gold">
          <ShoppingBag size={26} strokeWidth={1.5} />
        </span>
        <h1 className="mt-5 text-lg font-semibold">سبد خرید شما خالی است</h1>
        <p className="mt-2 text-xs text-ink-soft">برای تکمیل خرید ابتدا محصولی به سبد اضافه کنید.</p>
        <Link to="/shop" className="btn-gold mt-6 h-11 px-6 text-xs">
          رفتن به فروشگاه
        </Link>
      </div>
    )
  }

  const setField = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (form.fullName.trim().length < 3) next.fullName = 'نام و نام خانوادگی را کامل وارد کنید'
    if (!/^09\d{9}$/.test(form.mobile)) next.mobile = 'شماره موبایل باید با ۰۹ شروع شود و ۱۱ رقم باشد'
    if (!form.province) next.province = 'استان را انتخاب کنید'
    if (form.city.trim().length < 2) next.city = 'نام شهر را وارد کنید'
    if (form.address.trim().length < 10) next.address = 'آدرس کامل را وارد کنید'
    if (!/^\d{10}$/.test(form.postalCode)) next.postalCode = 'کد پستی باید ۱۰ رقم باشد'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const submit = (event) => {
    event.preventDefault()
    if (!validate()) {
      const firstError = document.querySelector('[data-invalid="true"]')
      firstError?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    const order = placeOrder({ customer: { ...form }, payment })
    navigate(`/order/${order.id}`, { replace: true })
  }

  return (
    <div className="pb-4">
      <div className="mb-6">
        <p className="eyebrow">تکمیل خرید</p>
        <h1 className="mt-2 text-2xl font-semibold sm:text-3xl">اطلاعات ارسال و پرداخت</h1>
      </div>

      <form onSubmit={submit} noValidate className="grid gap-6 lg:grid-cols-[1fr_340px] lg:items-start">
        <div className="flex flex-col gap-4">
          <section className="rounded-[24px] border border-white/[0.06] bg-graphite/30 p-4 sm:p-5">
            <h2 className="mb-4 text-sm font-semibold">اطلاعات گیرنده</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field
                label="نام و نام خانوادگی"
                value={form.fullName}
                onChange={(value) => setField('fullName', value)}
                error={errors.fullName}
                placeholder="مثلاً سارا محمدی"
              />
              <Field
                label="شماره موبایل"
                value={form.mobile}
                onChange={(value) => setField('mobile', toEn(value))}
                error={errors.mobile}
                placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                inputMode="numeric"
                dir="ltr"
              />
              <div>
                <label className="mb-1.5 block text-[11px] text-ink-soft">استان</label>
                <select
                  value={form.province}
                  onChange={(event) => setField('province', event.target.value)}
                  data-invalid={Boolean(errors.province)}
                  className={cx('field', errors.province && 'border-red-400/60')}
                >
                  <option value="">انتخاب استان</option>
                  {PROVINCES.map((province) => (
                    <option key={province} value={province}>
                      {province}
                    </option>
                  ))}
                </select>
                {errors.province && <p className="mt-1 text-[10px] text-red-300">{errors.province}</p>}
              </div>
              <Field
                label="شهر"
                value={form.city}
                onChange={(value) => setField('city', value)}
                error={errors.city}
                placeholder="مثلاً تهران"
              />
              <div className="sm:col-span-2">
                <Field
                  label="آدرس کامل"
                  value={form.address}
                  onChange={(value) => setField('address', value)}
                  error={errors.address}
                  placeholder="خیابان، کوچه، پلاک، واحد"
                  textarea
                />
              </div>
              <Field
                label="کد پستی"
                value={form.postalCode}
                onChange={(value) => setField('postalCode', toEn(value))}
                error={errors.postalCode}
                placeholder="۱۰ رقم"
                inputMode="numeric"
                dir="ltr"
              />
              <div className="sm:col-span-2">
                <Field
                  label="توضیحات سفارش (اختیاری)"
                  value={form.note}
                  onChange={(value) => setField('note', value)}
                  placeholder="زمان تحویل، جزئیات بسته‌بندی و ..."
                  textarea
                />
              </div>
            </div>
          </section>

          <section className="rounded-[24px] border border-white/[0.06] bg-graphite/30 p-4 sm:p-5">
            <h2 className="mb-4 text-sm font-semibold">روش پرداخت</h2>
            <div className="flex flex-col gap-2">
              <PaymentOption
                active={payment === 'online'}
                onClick={() => setPayment('online')}
                icon={<CreditCard size={16} />}
                title="پرداخت آنلاین"
                description="پرداخت امن از طریق درگاه بانکی"
              />
              <PaymentOption
                active={payment === 'cod'}
                onClick={() => setPayment('cod')}
                icon={<Wallet size={16} />}
                title="پرداخت در محل"
                description="پرداخت نقدی یا کارتخوان هنگام تحویل"
              />
            </div>
            <p className="mt-3 flex items-center gap-1.5 text-[10px] text-ink-soft">
              <Lock size={12} className="text-gold" />
              درگاه پرداخت آنلاین در حال راه‌اندازی است؛ سفارش شما ثبت و توسط پشتیبانی پیگیری می‌شود.
            </p>
          </section>
        </div>

        <aside className="rounded-[24px] border border-white/[0.06] bg-surface p-5 lg:sticky lg:top-24">
          <h2 className="mb-4 text-sm font-semibold">خلاصه سفارش</h2>
          <ul className="flex flex-col gap-3">
            {cartItems.map((item) => (
              <li key={item.key} className="flex items-center gap-2.5">
                <span className="size-12 shrink-0 overflow-hidden rounded-xl bg-[#1d1d1d]">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="size-full object-cover"
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[11px] text-ink">{item.product.name}</span>
                  <span className="mt-0.5 block text-[10px] text-ink-soft">
                    {item.color} · {item.size} · {toFa(item.qty)} عدد
                  </span>
                </span>
                <span className="shrink-0 text-[11px] text-gold">
                  {formatPrice(item.product.price * item.qty)}
                </span>
              </li>
            ))}
          </ul>

          <dl className="mt-4 flex flex-col gap-2.5 border-t border-white/[0.07] pt-4 text-xs">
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
            <div className="flex items-center justify-between text-sm font-semibold">
              <dt>مبلغ قابل پرداخت</dt>
              <dd className="text-gold">{formatPrice(totals.total)}</dd>
            </div>
          </dl>

          <button type="submit" className="btn-gold mt-5 h-12 w-full text-xs">
            ثبت سفارش و پرداخت
          </button>
          <Link
            to="/cart"
            className="mt-3 block text-center text-[11px] text-ink-soft transition hover:text-gold"
          >
            بازگشت به سبد خرید
          </Link>
        </aside>
      </form>
    </div>
  )
}

function Field({ label, value, onChange, error, placeholder, textarea, inputMode, dir }) {
  return (
    <div>
      <label className="mb-1.5 block text-[11px] text-ink-soft">{label}</label>
      {textarea ? (
        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          rows={3}
          data-invalid={Boolean(error)}
          className={cx('field resize-none', error && 'border-red-400/60')}
        />
      ) : (
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          inputMode={inputMode}
          dir={dir}
          data-invalid={Boolean(error)}
          className={cx('field', error && 'border-red-400/60')}
        />
      )}
      {error && <p className="mt-1 text-[10px] text-red-300">{error}</p>}
    </div>
  )
}

function PaymentOption({ active, onClick, icon, title, description }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cx(
        'flex items-center gap-3 rounded-2xl border px-4 py-3 text-right transition',
        active
          ? 'border-gold bg-gold/[0.08]'
          : 'border-white/10 bg-[#1c1c1c] hover:border-white/25'
      )}
    >
      <span
        className={cx(
          'grid size-9 shrink-0 place-items-center rounded-full',
          active ? 'bg-gold text-[#241a0f]' : 'bg-white/5 text-ink-soft'
        )}
      >
        {icon}
      </span>
      <span className="flex-1">
        <span className={cx('block text-xs', active ? 'font-medium text-ink' : 'text-ink')}>
          {title}
        </span>
        <span className="mt-0.5 block text-[10px] text-ink-soft">{description}</span>
      </span>
      <span
        className={cx(
          'grid size-4 place-items-center rounded-full border',
          active ? 'border-gold' : 'border-white/25'
        )}
      >
        {active && <span className="size-2 rounded-full bg-gold" />}
      </span>
    </button>
  )
}
