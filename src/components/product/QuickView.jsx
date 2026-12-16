import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Heart, ShoppingBag, X } from 'lucide-react'
import { useStore } from '../../store/StoreContext'
import { useUI } from '../../store/UIContext'
import { ColorPicker, SizePicker } from './Options'
import Price from '../ui/Price'
import { cx } from '../../lib/format'

export default function QuickView() {
  const { quickView, closeQuickView } = useUI()
  const { addToCart, toggleWishlist, isWishlisted } = useStore()
  const [size, setSize] = useState('')
  const [color, setColor] = useState('')

  useEffect(() => {
    if (!quickView) return
    setSize(quickView.sizes[0])
    setColor(quickView.colors[0]?.name ?? '')
  }, [quickView])

  useEffect(() => {
    if (!quickView) return
    const onKey = (event) => {
      if (event.key === 'Escape') closeQuickView()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [quickView, closeQuickView])

  if (!quickView) return null
  const liked = isWishlisted(quickView.id)

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm animate-fade-in sm:items-center sm:p-6"
      onClick={closeQuickView}
      role="dialog"
      aria-modal="true"
      aria-label={`مشاهده سریع ${quickView.name}`}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-[28px] border border-white/10 bg-surface shadow-panel animate-fade-up sm:rounded-[28px]"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={closeQuickView}
          aria-label="بستن"
          className="absolute left-4 top-4 z-10 grid size-9 place-items-center rounded-full bg-black/50 text-ink backdrop-blur transition hover:bg-gold hover:text-[#241a0f]"
        >
          <X size={16} />
        </button>

        <div className="grid gap-0 sm:grid-cols-2">
          <div className="relative aspect-[4/5] overflow-hidden bg-[#1d1d1d] sm:aspect-auto sm:h-full">
            <img
              src={quickView.images[0]}
              alt={quickView.name}
              className="size-full object-cover"
            />
          </div>

          <div className="flex flex-col gap-4 p-5 sm:p-6">
            <div>
              <p className="eyebrow mb-1">مشاهده سریع</p>
              <h3 className="text-xl font-semibold">{quickView.name}</h3>
              <p className="mt-1 text-xs text-ink-soft">{quickView.subtitle}</p>
            </div>

            <Price value={quickView.price} oldValue={quickView.oldPrice} size="lg" showDiscount />

            <p className="line-clamp-3 text-xs leading-6 text-ink-soft">{quickView.description}</p>

            <ColorPicker colors={quickView.colors} value={color} onChange={setColor} />
            <SizePicker sizes={quickView.sizes} value={size} onChange={setSize} />

            <div className="mt-auto flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  addToCart(quickView, { size, color })
                  closeQuickView()
                }}
                disabled={!quickView.inStock}
                className="btn-gold h-11 flex-1 text-xs"
              >
                <ShoppingBag size={15} />
                {quickView.inStock ? 'افزودن به سبد خرید' : 'ناموجود'}
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(quickView.id)}
                aria-label="علاقه‌مندی"
                className={cx(
                  'icon-btn size-11',
                  liked && 'bg-gold text-[#241a0f]'
                )}
              >
                <Heart size={16} fill={liked ? 'currentColor' : 'none'} />
              </button>
            </div>

            <Link
              to={`/product/${quickView.id}`}
              onClick={closeQuickView}
              className="group inline-flex items-center justify-center gap-1.5 text-xs text-ink-soft transition hover:text-gold"
            >
              مشاهده جزئیات کامل
              <ArrowLeft size={13} className="transition group-hover:-translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
