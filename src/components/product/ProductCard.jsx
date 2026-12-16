import { Link } from 'react-router-dom'
import { Eye, Heart, ShoppingBag } from 'lucide-react'
import { useStore } from '../../store/StoreContext'
import { useUI } from '../../store/UIContext'
import { cx, discountPercent, toFa } from '../../lib/format'
import Price from '../ui/Price'

export default function ProductCard({ product, className = '' }) {
  const { toggleWishlist, isWishlisted, addToCart } = useStore()
  const { openQuickView } = useUI()
  const liked = isWishlisted(product.id)
  const discount = discountPercent(product.price, product.oldPrice)

  return (
    <article className={cx('group flex flex-col', className)}>
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.06] bg-[#1d1d1d] shadow-card">
        <Link
          to={`/product/${product.id}`}
          className="block aspect-[3/4] overflow-hidden"
          aria-label={product.name}
        >
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className={cx(
              'size-full object-cover transition duration-[900ms] ease-out group-hover:scale-[1.06]',
              !product.inStock && 'opacity-60 grayscale-[35%]'
            )}
          />
        </Link>

        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-2.5">
          {discount > 0 ? (
            <span className="rounded-full bg-gold px-2 py-1 text-[10px] font-bold text-[#241a0f]">
              {toFa(discount)}٪
            </span>
          ) : (
            <span />
          )}
          {!product.inStock && (
            <span className="rounded-full bg-black/70 px-2 py-1 text-[10px] text-ink">ناموجود</span>
          )}
        </div>

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={liked ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
          aria-pressed={liked}
          className={cx(
            'absolute left-2.5 top-2.5 grid size-9 place-items-center rounded-full backdrop-blur transition duration-300',
            liked
              ? 'bg-gold text-[#241a0f]'
              : 'bg-black/45 text-ink hover:bg-gold hover:text-[#241a0f]'
          )}
        >
          <Heart size={15} fill={liked ? 'currentColor' : 'none'} className={liked ? 'animate-pop' : ''} />
        </button>

        <div className="absolute inset-x-2.5 bottom-2.5 flex translate-y-3 gap-1.5 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 focus-within:translate-y-0 focus-within:opacity-100">
          <button
            type="button"
            onClick={() => addToCart(product)}
            disabled={!product.inStock}
            className="btn-gold h-9 flex-1 text-[11px]"
          >
            <ShoppingBag size={14} />
            افزودن به سبد
          </button>
          <button
            type="button"
            onClick={() => openQuickView(product)}
            aria-label="مشاهده سریع"
            className="icon-btn size-9 backdrop-blur"
          >
            <Eye size={15} />
          </button>
        </div>
      </div>

      <div className="mt-3 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <Link
            to={`/product/${product.id}`}
            className="block truncate text-sm font-medium text-ink transition hover:text-gold"
          >
            {product.name}
          </Link>
          <p className="mt-0.5 truncate text-[11px] text-ink-soft">{product.subtitle}</p>
        </div>
      </div>
      <Price value={product.price} oldValue={product.oldPrice} size="sm" className="mt-2" />
    </article>
  )
}
