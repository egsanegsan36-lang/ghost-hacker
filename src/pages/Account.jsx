import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Heart, LogOut, MapPin, Package, User } from 'lucide-react'
import { useStore } from '../store/StoreContext'
import { formatDate, formatPrice, toFa } from '../lib/format'
import { cx } from '../lib/format'

export default function Account() {
  const { user } = useStore()
  return user ? <ProfilePanel /> : <AuthPanel />
}

function AuthPanel() {
  const { login, register } = useStore()
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ name: '', phone: '', password: '' })
  const [error, setError] = useState('')

  const setField = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }))
    setError('')
  }

  const submit = (event) => {
    event.preventDefault()
    const phone = form.phone.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
    if (!/^09\d{9}$/.test(phone)) {
      setError('شماره موبایل باید با ۰۹ شروع شود و ۱۱ رقم باشد')
      return
    }
    if (form.password.length < 4) {
      setError('رمز عبور حداقل ۴ کاراکتر باشد')
      return
    }
    if (mode === 'register' && form.name.trim().length < 3) {
      setError('نام و نام خانوادگی را کامل وارد کنید')
      return
    }
    const result =
      mode === 'login'
        ? login({ phone, password: form.password })
        : register({ name: form.name.trim(), phone, password: form.password })
    if (!result.ok) setError(result.error)
  }

  return (
    <div className="mx-auto max-w-md pb-4">
      <div className="mb-6 text-center">
        <p className="eyebrow">حساب کاربری</p>
        <h1 className="mt-2 text-2xl font-semibold">به میلانوشاپ خوش آمدید</h1>
        <p className="mt-2 text-xs text-ink-soft">
          برای پیگیری سفارش‌ها و ذخیره علاقه‌مندی‌ها وارد شوید.
        </p>
      </div>

      <div className="rounded-[26px] border border-white/[0.06] bg-graphite/30 p-5 sm:p-6">
        <div className="mb-5 grid grid-cols-2 gap-1 rounded-full border border-white/10 bg-[#1b1b1b] p-1">
          {[
            { id: 'login', label: 'ورود' },
            { id: 'register', label: 'ثبت‌نام' }
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setMode(tab.id)
                setError('')
              }}
              className={cx(
                'rounded-full py-2 text-xs transition',
                mode === tab.id ? 'bg-gold font-semibold text-[#241a0f]' : 'text-ink-soft'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <form onSubmit={submit} noValidate className="flex flex-col gap-3">
          {mode === 'register' && (
            <div>
              <label className="mb-1.5 block text-[11px] text-ink-soft">نام و نام خانوادگی</label>
              <input
                value={form.name}
                onChange={(event) => setField('name', event.target.value)}
                className="field"
                placeholder="مثلاً سارا محمدی"
              />
            </div>
          )}
          <div>
            <label className="mb-1.5 block text-[11px] text-ink-soft">شماره موبایل</label>
            <input
              value={form.phone}
              onChange={(event) => setField('phone', event.target.value)}
              className="field"
              placeholder="۰۹۱۲۳۴۵۶۷۸۹"
              inputMode="numeric"
              dir="ltr"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[11px] text-ink-soft">رمز عبور</label>
            <input
              type="password"
              value={form.password}
              onChange={(event) => setField('password', event.target.value)}
              className="field"
              placeholder="••••••"
              dir="ltr"
            />
          </div>

          {error && (
            <p className="rounded-xl border border-red-400/30 bg-red-950/40 px-3 py-2 text-[11px] text-red-200">
              {error}
            </p>
          )}

          <button type="submit" className="btn-gold mt-1 h-11 text-xs">
            {mode === 'login' ? 'ورود به حساب' : 'ایجاد حساب کاربری'}
          </button>
        </form>

        <p className="mt-4 text-center text-[10px] leading-5 text-ink-soft">
          اطلاعات حساب به‌صورت محلی روی همین مرورگر نگه داشته می‌شود.
        </p>
      </div>
    </div>
  )
}

function ProfilePanel() {
  const { user, logout, updateProfile, orders, wishlist } = useStore()
  const navigate = useNavigate()
  const [tab, setTab] = useState('profile')
  const [name, setName] = useState(user.name || '')
  const [email, setEmail] = useState(user.email || '')
  const [address, setAddress] = useState(user.address || '')

  const tabs = [
    { id: 'profile', label: 'اطلاعات شخصی', icon: User },
    { id: 'orders', label: 'سفارش‌های من', icon: Package },
    { id: 'address', label: 'آدرس‌ها', icon: MapPin }
  ]

  return (
    <div className="pb-4">
      <div className="mb-6 flex items-center gap-4 rounded-[26px] border border-white/[0.06] bg-graphite/30 p-5">
        <span className="grid size-14 shrink-0 place-items-center rounded-full bg-gold/15 font-display text-xl text-gold">
          {(user.name || 'م').trim().charAt(0)}
        </span>
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-lg font-semibold">{user.name}</h1>
          <p className="mt-1 text-[11px] text-ink-soft" dir="ltr">
            {user.phone}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            logout()
            navigate('/')
          }}
          className="btn-outline h-9 gap-1.5 px-3 text-[11px]"
        >
          <LogOut size={13} />
          خروج
        </button>
      </div>

      <div className="no-scrollbar mb-4 flex gap-2 overflow-x-auto">
        {tabs.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={cx(
                'flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-[11px] transition',
                tab === item.id
                  ? 'border-gold bg-gold font-semibold text-[#241a0f]'
                  : 'border-white/10 bg-[#1c1c1c] text-ink-soft hover:text-ink'
              )}
            >
              <Icon size={13} />
              {item.label}
            </button>
          )
        })}
        <Link
          to="/wishlist"
          className="flex shrink-0 items-center gap-1.5 rounded-full border border-white/10 bg-[#1c1c1c] px-4 py-2 text-[11px] text-ink-soft transition hover:text-ink"
        >
          <Heart size={13} />
          علاقه‌مندی‌ها ({toFa(wishlist.length)})
        </Link>
      </div>

      {tab === 'profile' && (
        <form
          onSubmit={(event) => {
            event.preventDefault()
            updateProfile({ name, email, address })
          }}
          className="rounded-[24px] border border-white/[0.06] bg-surface p-5"
        >
          <h2 className="mb-4 text-sm font-semibold">اطلاعات شخصی</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-[11px] text-ink-soft">نام و نام خانوادگی</label>
              <input value={name} onChange={(event) => setName(event.target.value)} className="field" />
            </div>
            <div>
              <label className="mb-1.5 block text-[11px] text-ink-soft">ایمیل</label>
              <input
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="field"
                placeholder="you@example.com"
                dir="ltr"
              />
            </div>
          </div>
          <button type="submit" className="btn-gold mt-4 h-10 px-5 text-[11px]">
            ذخیره تغییرات
          </button>
        </form>
      )}

      {tab === 'address' && (
        <form
          onSubmit={(event) => {
            event.preventDefault()
            updateProfile({ name: user.name, email: user.email, address })
          }}
          className="rounded-[24px] border border-white/[0.06] bg-surface p-5"
        >
          <h2 className="mb-4 text-sm font-semibold">آدرس تحویل</h2>
          <textarea
            value={address}
            onChange={(event) => setAddress(event.target.value)}
            rows={3}
            placeholder="استان، شهر، خیابان، پلاک، واحد"
            className="field resize-none"
          />
          <button type="submit" className="btn-gold mt-4 h-10 px-5 text-[11px]">
            ذخیره آدرس
          </button>
        </form>
      )}

      {tab === 'orders' && (
        <div className="rounded-[24px] border border-white/[0.06] bg-surface p-5">
          <h2 className="mb-4 text-sm font-semibold">سفارش‌های من</h2>
          {orders.length === 0 ? (
            <div className="py-6 text-center">
              <p className="text-xs text-ink-soft">هنوز سفارشی ثبت نکرده‌اید.</p>
              <Link to="/shop" className="btn-gold mt-4 h-10 px-5 text-[11px]">
                شروع خرید
              </Link>
            </div>
          ) : (
            <ul className="flex flex-col gap-2">
              {orders.map((order) => (
                <li
                  key={order.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-white/[0.06] bg-[#1c1c1c] px-3 py-3"
                >
                  <div className="min-w-0">
                    <p className="text-[11px] text-ink">{order.id}</p>
                    <p className="mt-0.5 text-[10px] text-ink-soft">
                      {formatDate(order.createdAt)} — {order.status}
                    </p>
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
          )}
        </div>
      )}
    </div>
  )
}
