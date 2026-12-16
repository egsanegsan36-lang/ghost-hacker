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
      <div className="relative overflow-hidden rounded-xl bg-graphite">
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
              'size-full object-cover transition duration-[900ms] ease-out group-hover:scale-[1.04]',
              !product.inStock && 'opacity-60 grayscale-[35%]'
            )}
          />
        </Link>

        {discount > 0 && (
          <span className="pointer-events-none absolute right-2.5 top-2.5 rounded-full bg-ink px-2 py-1 text-[10px] font-medium text-white">
            {toFa(discount)}٪
          </span>
        )}
        {!product.inStock && (
          <span className="pointer-events-none absolute right-2.5 top-2.5 rounded-full bg-white/90 px-2 py-1 text-[10px] text-ink">
            ناموجود
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={liked ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
          aria-pressed={liked}
          className={cx(
            'absolute left-2.5 top-2.5 grid size-8 place-items-center rounded-full bg-white/85 backdrop-blur transition duration-300',
            liked ? 'text-ink' : 'text-ink/60 hover:text-ink'
          )}
        >
          <Heart
            size={15}
            fill={liked ? 'currentColor' : 'none'}
            className={liked ? 'animate-pop' : ''}
          />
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
            className="grid size-9 place-items-center rounded-full bg-white/90 text-ink backdrop-blur transition hover:bg-white"
          >
            <Eye size={15} />
          </button>
        </div>
      </div>

      <div className="mt-3 flex flex-col items-center text-center">
        <Link
          to={`/product/${product.id}`}
          className="block w-full truncate text-[13px] text-ink transition hover:opacity-70"
        >
          {product.name}
        </Link>
        <Price value={product.price} oldValue={product.oldPrice} size="sm" className="mt-1.5 justify-center" />
      </div>
    </article>
  )
}
