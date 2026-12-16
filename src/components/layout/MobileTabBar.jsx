import { Link, useLocation } from 'react-router-dom'
import { Heart, Home, ShoppingBag, Store, User } from 'lucide-react'
import { useStore } from '../../store/StoreContext'
import { cx, toFa } from '../../lib/format'

export default function MobileTabBar() {
  const { cartCount, wishlist } = useStore()
  const { pathname } = useLocation()

  const items = [
    { to: '/', label: 'خانه', icon: Home, active: pathname === '/' },
    { to: '/shop', label: 'فروشگاه', icon: Store, active: pathname.startsWith('/shop') },
    {
      to: '/wishlist',
      label: 'علاقه‌مندی',
      icon: Heart,
      active: pathname === '/wishlist',
      badge: wishlist.length
    },
    { to: '/cart', label: 'سبد خرید', icon: ShoppingBag, active: pathname === '/cart', badge: cartCount },
    { to: '/account', label: 'حساب من', icon: User, active: pathname === '/account' }
  ]

  return (
    <nav
      className="fixed inset-x-3 bottom-3 z-40 lg:hidden"
      aria-label="ناوبری موبایل"
    >
      <div className="flex items-center justify-between rounded-[26px] border border-white/10 bg-[#161616]/95 px-1.5 py-1.5 shadow-panel backdrop-blur-xl">
        {items.map((item) => {
          const Icon = item.icon
          return (
            <Link
              key={item.to}
              to={item.to}
              className={cx(
                'relative flex flex-1 flex-col items-center gap-1 rounded-[20px] py-2 text-[10px] transition',
                item.active ? 'bg-white/[0.06] text-gold' : 'text-ink-soft hover:text-ink'
              )}
            >
              <Icon size={18} />
              {item.label}
              {item.badge > 0 && (
                <span className="absolute right-1/2 top-1 grid size-[16px] -translate-y-0 translate-x-4 place-items-center rounded-full bg-gold text-[9px] font-bold text-[#241a0f]">
                  {toFa(item.badge)}
                </span>
              )}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
