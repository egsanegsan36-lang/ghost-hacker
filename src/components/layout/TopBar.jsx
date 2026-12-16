import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Heart, Menu, Search, ShoppingBag, User } from 'lucide-react'
import { useStore } from '../../store/StoreContext'
import { useUI } from '../../store/UIContext'
import { cx, formatPrice, toFa } from '../../lib/format'

export default function TopBar() {
  const { setSidebarOpen, navCollapsed, toggleNav } = useUI()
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
    <header className="sticky top-0 z-40 -mx-4 mb-5 border-b border-white/[0.05] bg-night/85 px-4 py-3 backdrop-blur-xl sm:-mx-6 sm:px-6 lg:-mx-6 lg:px-6 lg:py-4 xl:-mx-8 xl:px-8">
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={openMenu}
          aria-label="منو"
          className="icon-btn size-10 shrink-0"
        >
          <Menu size={18} />
        </button>

        <Link
          to="/"
          className={cx('shrink-0', navCollapsed ? '' : 'lg:hidden')}
          aria-label="میلانوشاپ"
        >
          <span className="font-display text-[17px] tracking-[0.14em] text-ink">MILANO</span>
          <span className="font-display text-[17px] tracking-[0.14em] text-gold">SHOP</span>
        </Link>

        <form onSubmit={submit} className="relative hidden flex-1 lg:block lg:max-w-[460px]">
          <Search
            size={16}
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink-soft"
          />
          <input
            value={term}
            onChange={(event) => setTerm(event.target.value)}
            type="search"
            placeholder="جستجوی محصولات..."
            aria-label="جستجوی محصولات"
            className="h-11 w-full rounded-full border border-white/10 bg-[#1b1b1b]/80 pe-4 ps-11 text-xs text-ink outline-none transition placeholder:text-ink-soft/70 focus:border-gold/60 focus:ring-2 focus:ring-gold/10"
          />
        </form>

        <div className="ms-auto flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSearchOpen((value) => !value)}
            aria-label="جستجو"
            aria-expanded={searchOpen}
            className="icon-btn size-10 lg:hidden"
          >
            <Search size={17} />
          </button>

          <Link to="/wishlist" aria-label="علاقه‌مندی‌ها" className="icon-btn relative size-10">
            <Heart size={17} />
            {wishlist.length > 0 && (
              <span className="absolute -left-1 -top-1 grid size-[18px] place-items-center rounded-full bg-gold text-[9px] font-bold text-[#241a0f]">
                {toFa(wishlist.length)}
              </span>
            )}
          </Link>

          <Link to="/cart" aria-label="سبد خرید" className="icon-btn relative size-10 lg:hidden">
            <ShoppingBag size={17} />
            {cartCount > 0 && (
              <span
                key={cartCount}
                className="absolute -left-1 -top-1 grid size-[18px] animate-pop place-items-center rounded-full bg-gold text-[9px] font-bold text-[#241a0f]"
              >
                {toFa(cartCount)}
              </span>
            )}
          </Link>

          <Link
            to="/cart"
            aria-label="سبد خرید"
            className="hidden h-10 shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full border border-white/10 bg-[#1b1b1b]/80 pe-3 ps-4 text-[11px] text-ink transition duration-300 hover:border-gold/50 lg:inline-flex"
          >
            <span className="tabular-nums">
              {cartCount > 0 ? formatPrice(totals.total) : 'سبد خرید'}
            </span>
            <span className="relative grid size-6 place-items-center text-gold">
              <ShoppingBag size={15} />
              {cartCount > 0 && (
                <span className="absolute -left-1.5 -top-1.5 grid size-[15px] place-items-center rounded-full bg-gold text-[8px] font-bold text-[#241a0f]">
                  {toFa(cartCount)}
                </span>
              )}
            </span>
          </Link>

          <Link
            to="/account"
            aria-label="حساب کاربری"
            className="icon-btn hidden size-10 sm:grid"
          >
            <User size={17} />
          </Link>
        </div>
      </div>

      {searchOpen && (
        <form onSubmit={submit} className="relative mt-3 lg:hidden">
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
            className="h-11 w-full rounded-full border border-white/10 bg-[#1b1b1b] pe-4 ps-11 text-xs text-ink outline-none transition placeholder:text-ink-soft/70 focus:border-gold/60"
          />
        </form>
      )}
    </header>
  )
}
