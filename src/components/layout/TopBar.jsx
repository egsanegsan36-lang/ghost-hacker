import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Heart, Menu, Search, ShoppingBag, User } from 'lucide-react'
import { useStore } from '../../store/StoreContext'
import { useUI } from '../../store/UIContext'
import { toFa } from '../../lib/format'

export default function TopBar() {
  const { setSidebarOpen } = useUI()
  const { cartCount, wishlist } = useStore()
  const navigate = useNavigate()
  const [term, setTerm] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)

  const submit = (event) => {
    event.preventDefault()
    const query = term.trim()
    navigate(query ? `/shop?q=${encodeURIComponent(query)}` : '/shop')
    setSearchOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 -mx-4 mb-5 border-b border-white/[0.05] bg-night/85 px-4 py-3 backdrop-blur-xl sm:-mx-6 sm:px-6 lg:-mx-6 lg:px-6 lg:py-4 xl:-mx-8 xl:px-8">
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          aria-label="باز کردن منو"
          className="icon-btn size-10 shrink-0 lg:hidden"
        >
          <Menu size={18} />
        </button>

        <Link to="/" className="shrink-0 lg:hidden" aria-label="میلانوشاپ">
          <span className="font-display text-[17px] tracking-[0.14em] text-ink">MILANO</span>
          <span className="font-display text-[17px] tracking-[0.14em] text-gold">SHOP</span>
        </Link>

        <form onSubmit={submit} className="relative hidden flex-1 lg:block lg:max-w-[420px]">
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

          <Link to="/cart" aria-label="سبد خرید" className="icon-btn relative size-10">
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
