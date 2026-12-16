import { Heart, Share2 } from 'lucide-react'
import { featuredProduct } from '../../data/products'
import { useStore } from '../../store/StoreContext'
import { ColorPicker, SizePicker } from '../product/Options'
import Price from '../ui/Price'
import { cx } from '../../lib/format'

export default function FeaturedCard({ size, color, onSizeChange, onColorChange }) {
  const product = featuredProduct
  const { toggleWishlist, isWishlisted, notify } = useStore()
  const liked = isWishlisted(product.id)

  const share = async () => {
    const url = `${window.location.origin}/product/${product.id}`
    try {
      if (navigator.share) {
        await navigator.share({ title: product.name, url })
      } else {
        await navigator.clipboard.writeText(url)
        notify('لینک محصول در کلیپ‌بورد کپی شد')
      }
    } catch {
      /* کاربر انصراف داده است */
    }
  }

  return (
    <section
      id="featured"
      className="surface relative overflow-hidden rounded-[30px] shadow-panel animate-fade-up"
      aria-label="محصول ویژه"
    >
      <div className="grid lg:grid-cols-[1.04fr_1fr]">
        <div className="relative min-h-[360px] overflow-hidden bg-graphite sm:min-h-[440px] lg:min-h-[600px]">
          <img
            src={product.images[0]}
            alt={product.name}
            className="absolute inset-0 size-full object-cover object-[50%_18%]"
          />
          <div className="absolute inset-y-0 left-0 hidden w-28 bg-gradient-to-r from-surface to-transparent lg:block" />
          <div className="absolute bottom-4 right-4 flex flex-col gap-2">
            <button
              type="button"
              onClick={share}
              aria-label="اشتراک‌گذاری محصول"
              className="icon-btn size-10 bg-black/45 backdrop-blur-md hover:bg-gold"
            >
              <Share2 size={16} />
            </button>
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label="افزودن به علاقه‌مندی‌ها"
              aria-pressed={liked}
              className={cx(
                'grid size-10 place-items-center rounded-full backdrop-blur-md transition duration-300',
                liked
                  ? 'bg-gold text-[#241a0f]'
                  : 'bg-black/45 text-ink hover:bg-gold hover:text-[#241a0f]'
              )}
            >
              <Heart size={16} fill={liked ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-5 p-6 sm:p-8 lg:p-9 xl:p-11">
          <p className="eyebrow">جدیدترین محصول</p>

          <div>
            <h1 className="text-[32px] font-semibold leading-[1.18] text-ink sm:text-[40px] xl:text-[46px]">
              {product.name}
            </h1>
            <p className="mt-3 max-w-sm text-xs leading-7 text-ink-soft">{product.description}</p>
          </div>

          <Price value={product.price} oldValue={product.oldPrice} size="xl" showDiscount />

          <div className="h-px w-full bg-white/[0.07]" />

          <ColorPicker colors={product.colors} value={color} onChange={onColorChange} />
          <SizePicker sizes={product.sizes} value={size} onChange={onSizeChange} />

          <div className="mt-1 flex items-center gap-2 text-[11px] text-ink-soft">
            <span className="size-1.5 rounded-full bg-gold" />
            موجود در انبار — ارسال امروز
          </div>
        </div>
      </div>
    </section>
  )
}
