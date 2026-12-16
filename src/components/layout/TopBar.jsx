import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Heart, Menu, Search, ShoppingBag, Truck, User } from 'lucide-react'
import { useStore } from '../../store/StoreContext'
import { useUI } from '../../store/UIContext'
import { cx, formatPrice, toFa } from '../../lib/format'

const MENU = [
  { to: '/', label: 'صفحه اصلی' },
  { to: '/shop', label: 'فروشگاه' },
  { to: '/shop?sort=newest', label: 'جدیدترین‌ها' },
  { to: '/about', label: 'درباره ما' },
  { to: '/contact', label: 'تماس با ما' }
]

export default function TopBar() {
  const { setSidebarOpen, toggleNav } = useUI()
  const { cartCount, wishlist, totals } = useStore()
  const navigate = useNavigate()
  const [term, setTerm] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)

  const submit = (event) => {
    event.preventDefault()
    const query = term.trim()
    navigate(query ? `/shop?q=${encodeURIComponent(query)}` : '/shop')
    setSearchOpen(false)
  }

  /* در دسکتاپ پنل دسته‌بندی باز و بسته می‌شود، در موبایل کشوی منو باز می‌شود */
  const openMenu = () => {
    if (window.matchMedia('(min-width: 1024px)').matches) toggleNav()
    else setSidebarOpen(true)
  }

  return (
    <>
      <div className="hidden bg-ink text-white sm:block">
        <div className="flex items-center justify-between gap-4 py-2 text-[10px]">
          <p className="flex items-center gap-2 text-white/85">
            <Truck size={13} strokeWidth={1.6} />
            ارسال رایگان برای سفارش‌های بالای ۲ میلیون تومان
          </p>
          <div className="flex items-center gap-5 text-white/70">
            <Link to="/orders" className="transition hover:text-white">
              پیگیری سفارش
            </Link>
            <Link to="/wishlist" className="transition hover:text-white">
              علاقه‌مندی‌ها
            </Link>
            <Link to="/account" className="transition hover:text-white">
              ورود / ثبت‌نام
            </Link>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 -mx-4 mb-6 border-b border-line bg-white/90 px-4 backdrop-blur-xl sm:-mx-6 sm:px-6 xl:-mx-8 xl:px-8">
        <div className="flex items-center gap-3 py-3 lg:py-4">
          <button
            type="button"
            onClick={openMenu}
            aria-label="منو"
            className="icon-btn size-10 shrink-0"
          >
            <Menu size={19} strokeWidth={1.6} />
          </button>

          <Link to="/" className="shrink-0" aria-label="میلانوشاپ">
            <span className="font-display text-[20px] tracking-[0.16em] text-ink">MILANO</span>
            <span className="font-display text-[20px] tracking-[0.16em] text-beige">SHOP</span>
          </Link>

          <nav className="hidden flex-1 items-center justify-center gap-4 md:flex lg:gap-7">
            {MENU.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="text-[12px] text-ink/80 transition hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="ms-auto flex items-center gap-1 lg:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((value) => !value)}
              aria-label="جستجو"
              aria-expanded={searchOpen}
              className="icon-btn size-10"
            >
              <Search size={18} strokeWidth={1.6} />
            </button>

            <Link to="/wishlist" aria-label="علاقه‌مندی‌ها" className="icon-btn relative size-10">
              <Heart size={18} strokeWidth={1.6} />
              {wishlist.length > 0 && (
                <span className="absolute -left-0.5 -top-0.5 grid size-[17px] place-items-center rounded-full bg-ink text-[9px] font-bold text-white">
                  {toFa(wishlist.length)}
                </span>
              )}
            </Link>

            <Link
              to="/account"
              aria-label="حساب کاربری"
              className="icon-btn hidden size-10 sm:grid"
            >
              <User size={18} strokeWidth={1.6} />
            </Link>

            <Link
              to="/cart"
              aria-label="سبد خرید"
              className="hidden h-10 shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full border border-line pe-3 ps-4 text-[11px] text-ink transition duration-300 hover:border-ink/30 lg:inline-flex"
            >
              <span className="tabular-nums">
                {cartCount > 0 ? formatPrice(totals.total) : 'سبد خرید'}
              </span>
              <span className="relative grid size-6 place-items-center">
                <ShoppingBag size={16} strokeWidth={1.6} />
                {cartCount > 0 && (
                  <span className="absolute -left-1.5 -top-1.5 grid size-[15px] place-items-center rounded-full bg-ink text-[8px] font-bold text-white">
                    {toFa(cartCount)}
                  </span>
                )}
              </span>
            </Link>

            <Link to="/cart" aria-label="سبد خرید" className="icon-btn relative size-10 lg:hidden">
              <ShoppingBag size={18} strokeWidth={1.6} />
              {cartCount > 0 && (
                <span
                  key={cartCount}
                  className="absolute -left-0.5 -top-0.5 grid size-[17px] animate-pop place-items-center rounded-full bg-ink text-[9px] font-bold text-white"
                >
                  {toFa(cartCount)}
                </span>
              )}
            </Link>
          </div>
        </div>

        {searchOpen && (
          <form onSubmit={submit} className="relative pb-3">
            <Search
              size={16}
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink-soft"
            />
            <input
              value={term}
              onChange={(event) => setTerm(event.target.value)}
              type="search"
              autoFocus
              placeholder="جستجوی محصولات..."
              aria-label="جستجوی محصولات"
              className={cx(
                'h-11 w-full rounded-full border border-line bg-graphite pe-4 ps-11 text-xs text-ink outline-none transition',
                'placeholder:text-ink-soft/70 focus:border-ink/30'
              )}
            />
          </form>
        )}
      </header>
    </>
  )
}
