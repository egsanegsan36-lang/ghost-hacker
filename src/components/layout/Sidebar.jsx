import { useEffect } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { CATEGORIES } from '../../data/products'
import { useUI } from '../../store/UIContext'
import { cx } from '../../lib/format'

const SIDEBAR_CATEGORIES = CATEGORIES.filter((category) => !['dress', 'skirt'].includes(category.id))

export default function Sidebar() {
  const { sidebarOpen, setSidebarOpen, navCollapsed, toggleNav } = useUI()
  const location = useLocation()
  const [params] = useSearchParams()
  const activeCategory = location.pathname === '/shop' ? params.get('category') : null

  useEffect(() => {
    setSidebarOpen(false)
  }, [location.pathname, location.search, setSidebarOpen])

  return (
    <>
      <div
        onClick={() => setSidebarOpen(false)}
        className={cx(
          'fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300 lg:hidden',
          sidebarOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        )}
        aria-hidden="true"
      />

      <aside
        className={cx(
          'fixed inset-y-0 right-0 z-50 flex w-[302px] max-w-[88vw] flex-col p-2.5 transition-transform duration-500 ease-out lg:inset-y-4 lg:right-4 lg:w-[272px] xl:w-[296px]',
          navCollapsed ? 'lg:translate-x-full' : 'lg:translate-x-0',
          sidebarOpen ? 'translate-x-0' : 'translate-x-full'
        )}
        aria-label="منوی دسته‌بندی‌ها"
      >
        <div className="flex h-full flex-col rounded-[30px] border border-white/[0.07] bg-surface p-4 shadow-panel">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={toggleNav}
              aria-label="بستن پنل دسته‌بندی‌ها"
              className="icon-btn hidden size-10 bg-transparent text-ink hover:bg-soft lg:grid"
            >
              <ChevronRight size={19} />
            </button>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              aria-label="بستن منو"
              className="icon-btn size-10 lg:hidden"
            >
              <X size={17} />
            </button>
          </div>

          <Link to="/" className="mt-3 block text-center" aria-label="میلانوشاپ">
            <span className="font-display text-[26px] font-medium tracking-[0.18em] text-ink">
              MILANO
            </span>
            <span className="font-display text-[26px] font-medium tracking-[0.18em] text-gold">
              SHOP
            </span>
            <span className="mt-1 block text-[9px] tracking-[0.42em] text-ink-soft">بوتیک لوکس</span>
          </Link>

          <div className="mt-4">
            <h2 className="font-display text-[24px] leading-none text-ink">زنانه</h2>
            <span className="mt-2 block h-px w-10 bg-gold/70" />
          </div>

          <nav className="no-scrollbar mt-2 flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto">
            {SIDEBAR_CATEGORIES.map((category) => {
              const active = activeCategory === category.id
              return (
                <Link
                  key={category.id}
                  to={`/shop?category=${category.id}`}
                  className={cx(
                    'group flex items-center gap-3 rounded-full py-0.5 pe-2 ps-1 transition duration-300',
                    active
                      ? 'bg-white/[0.06] ring-1 ring-inset ring-gold/50'
                      : 'hover:bg-white/[0.04]'
                  )}
                >
                  <span
                    className={cx(
                      'size-9 shrink-0 overflow-hidden rounded-full border bg-graphite transition',
                      active ? 'border-gold/70' : 'border-white/10 group-hover:border-white/25'
                    )}
                  >
                    <img
                      src={category.image}
                      alt=""
                      loading="lazy"
                      className="size-full object-cover"
                    />
                  </span>
                  <span
                    className={cx(
                      'flex-1 text-[13px] transition',
                      active ? 'font-medium text-gold' : 'text-ink-soft group-hover:text-ink'
                    )}
                  >
                    {category.name}
                  </span>
                  <ChevronLeft
                    size={15}
                    className={cx(
                      'transition duration-300',
                      active
                        ? 'text-gold'
                        : '-translate-x-1 text-ink-soft opacity-0 group-hover:translate-x-0 group-hover:opacity-70'
                    )}
                  />
                </Link>
              )
            })}
          </nav>

          <div className="relative mt-3 shrink-0 overflow-hidden rounded-[22px] border border-white/10">
            <img
              src="/images/wool-coat.jpg"
              alt="مجموعه پاییز و زمستان"
              className="absolute inset-0 size-full object-cover object-top"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/10" />
            <div className="relative flex flex-col gap-0.5 p-3.5 pt-12">
              <p className="text-[10px] tracking-[0.2em] text-gold">مجموعه فصل</p>
              <p className="font-display text-base leading-tight text-ink">پاییز و زمستان</p>
              <p className="font-display text-2xl leading-none text-beige">۱۴۰۵</p>
              <Link to="/shop" className="btn-gold mt-2.5 h-8 text-[11px]">
                مشاهده مجموعه
              </Link>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
