import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  RotateCcw,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  X,
  Zap
} from 'lucide-react'
import { PRODUCTS, categoryName, getProduct } from '../data/products'
import { useStore } from '../store/StoreContext'
import { ColorPicker, QuantityStepper, SizePicker } from '../components/product/Options'
import ProductCarousel from '../components/product/ProductCarousel'
import SectionHeading from '../components/ui/SectionHeading'
import Price from '../components/ui/Price'
import { cx, discountPercent, formatNumber, toFa } from '../lib/format'

export default function ProductDetail() {
  const { id } = useParams()
  const product = getProduct(id)

  if (!product) {
    return (
      <div className="rounded-[24px] border border-white/[0.06] bg-graphite/30 px-6 py-20 text-center">
        <p className="text-sm text-ink">این محصول پیدا نشد.</p>
        <Link to="/shop" className="btn-gold mt-5 h-10 px-5 text-[11px]">
          بازگشت به فروشگاه
        </Link>
      </div>
    )
  }

  return <ProductView key={product.id} product={product} />
}

function ProductView({ product }) {
  const { addToCart, toggleWishlist, isWishlisted, notify } = useStore()
  const navigate = useNavigate()
  const [size, setSize] = useState(product.sizes[0])
  const [color, setColor] = useState(product.colors[0]?.name ?? '')
  const [qty, setQty] = useState(1)
  const [activeImage, setActiveImage] = useState(0)
  const [lightbox, setLightbox] = useState(false)

  const liked = isWishlisted(product.id)
  const discount = discountPercent(product.price, product.oldPrice)
  const related = PRODUCTS.filter((item) => item.id !== product.id && item.category === product.category)
    .concat(PRODUCTS.filter((item) => item.id !== product.id && item.category !== product.category))
    .slice(0, 6)

  const share = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: product.name, url: window.location.href })
      } else {
        await navigator.clipboard.writeText(window.location.href)
        notify('لینک محصول کپی شد')
      }
    } catch {
      /* انصراف کاربر */
    }
  }

  const add = () => addToCart(product, { size, color, qty })
  const buyNow = () => {
    addToCart(product, { size, color, qty })
    navigate('/checkout')
  }

  return (
    <div className="pb-4">
      <nav className="mb-5 flex flex-wrap items-center gap-1.5 text-[11px] text-ink-soft">
        <Link to="/" className="transition hover:text-gold">
          خانه
        </Link>
        <ChevronLeft size={12} />
        <Link to={`/shop?category=${product.category}`} className="transition hover:text-gold">
          {categoryName(product.category)}
        </Link>
        <ChevronLeft size={12} />
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid gap-6 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div>
          <div className="relative overflow-hidden rounded-[26px] border border-white/[0.06] bg-graphite">
            <button
              type="button"
              onClick={() => setLightbox(true)}
              className="block aspect-[4/5] w-full cursor-zoom-in"
              aria-label="نمایش تصویر بزرگ"
            >
              <img
                src={product.images[activeImage]}
                alt={product.name}
                className="size-full object-cover"
              />
            </button>
            {discount > 0 && (
              <span className="absolute right-4 top-4 rounded-full bg-gold px-2.5 py-1 text-[10px] font-bold text-[#241a0f]">
                {toFa(discount)}٪ تخفیف
              </span>
            )}
          </div>

          {product.images.length > 1 && (
            <div className="mt-3 flex gap-2">
              {product.images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={`تصویر ${toFa(index + 1)}`}
                  className={cx(
                    'size-16 overflow-hidden rounded-xl border transition sm:size-20',
                    activeImage === index ? 'border-gold' : 'border-white/10 hover:border-white/30'
                  )}
                >
                  <img src={image} alt="" className="size-full object-cover" loading="lazy" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-5">
          <div>
            <p className="eyebrow">{categoryName(product.category)}</p>
            <h1 className="mt-2 text-2xl font-semibold sm:text-3xl">{product.name}</h1>
            <p className="mt-1.5 text-xs text-ink-soft">{product.subtitle}</p>

            <div className="mt-3 flex items-center gap-2">
              <span className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={13}
                    className={
                      star <= Math.round(product.rating) ? 'text-gold' : 'text-white/20'
                    }
                    fill={star <= Math.round(product.rating) ? 'currentColor' : 'none'}
                  />
                ))}
              </span>
              <span className="text-[11px] text-ink-soft">
                {toFa(product.rating)} از {toFa(product.reviews)} نظر
              </span>
            </div>
          </div>

          <Price value={product.price} oldValue={product.oldPrice} size="xl" showDiscount />

          <p className="text-xs leading-7 text-ink-soft">{product.description}</p>

          <div className="h-px bg-white/[0.07]" />

          <ColorPicker colors={product.colors} value={color} onChange={setColor} />
          <SizePicker sizes={product.sizes} value={size} onChange={setSize} />

          <Link
            to="/size-guide"
            className="w-fit text-[11px] text-gold transition hover:underline"
          >
            راهنمای سایز
          </Link>

          <div className="flex items-center gap-3">
            <QuantityStepper value={qty} onChange={setQty} />
            <span className="text-[11px] text-ink-soft">
              {product.inStock ? 'موجود در انبار' : 'ناموجود'}
            </span>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={add}
              disabled={!product.inStock}
              className="btn-gold h-12 flex-1 text-xs"
            >
              <ShoppingBag size={16} />
              افزودن به سبد خرید
            </button>
            <button
              type="button"
              onClick={buyNow}
              disabled={!product.inStock}
              className="btn-dark h-12 flex-1 text-xs"
            >
              <Zap size={15} className="text-gold" />
              خرید فوری
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              className={cx(
                'btn-outline h-11 flex-1 gap-2 text-[11px]',
                liked && 'border-gold/70 text-gold'
              )}
            >
              <Heart size={15} fill={liked ? 'currentColor' : 'none'} />
              {liked ? 'در علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
            </button>
            <button
              type="button"
              onClick={share}
              aria-label="اشتراک‌گذاری"
              className="icon-btn size-11 border border-white/15 bg-transparent hover:border-gold"
            >
              <Share2 size={15} />
            </button>
          </div>

          <div className="grid gap-2 rounded-[22px] border border-white/[0.06] bg-graphite/30 p-4 text-[11px] text-ink-soft">
            <div className="flex items-center gap-2">
              <Truck size={14} className="text-gold" />
              ارسال رایگان برای سفارش‌های بالای ۲ میلیون تومان
            </div>
            <div className="flex items-center gap-2">
              <RotateCcw size={14} className="text-gold" />
              ۷ روز ضمانت بازگشت کالا
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck size={14} className="text-gold" />
              پرداخت امن و اصالت تضمین‌شده کالا
            </div>
          </div>
        </div>
      </div>

      <section className="mt-10">
        <h2 className="mb-4 text-lg font-semibold">مشخصات محصول</h2>
        <div className="overflow-hidden rounded-[22px] border border-white/[0.06]">
          {product.specs.map((spec, index) => (
            <div
              key={spec.label}
              className={cx(
                'flex items-center justify-between gap-4 px-4 py-3 text-xs',
                index % 2 === 0 ? 'bg-graphite/40' : 'bg-graphite/20'
              )}
            >
              <span className="text-ink-soft">{spec.label}</span>
              <span className="text-ink">{spec.value}</span>
            </div>
          ))}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-[22px] border border-white/[0.06] bg-graphite/30 p-4">
            <h3 className="mb-2 text-xs font-medium text-ink">اطلاعات ارسال</h3>
            <p className="text-[11px] leading-6 text-ink-soft">
              ارسال تهران ۲۴ ساعته و سایر شهرها ۲ تا ۴ روز کاری. سفارش‌های بالای ۲ میلیون تومان
              ارسال رایگان دارند.
            </p>
          </div>
          <div className="rounded-[22px] border border-white/[0.06] bg-graphite/30 p-4">
            <h3 className="mb-2 text-xs font-medium text-ink">شرایط بازگشت</h3>
            <p className="text-[11px] leading-6 text-ink-soft">
              تا ۷ روز پس از دریافت، در صورت نداشتن اثر استفاده، امکان بازگشت یا تعویض سایز وجود
              دارد.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-10">
        <SectionHeading
          eyebrow="استایل مشابه"
          title="محصولات مرتبط"
          linkTo={`/shop?category=${product.category}`}
        />
        <ProductCarousel products={related} />
      </section>

      {lightbox && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/95 p-4 animate-fade-in"
          onClick={() => setLightbox(false)}
          role="dialog"
          aria-modal="true"
          aria-label="نمایش تصویر محصول"
        >
          <button
            type="button"
            onClick={() => setLightbox(false)}
            aria-label="بستن"
            className="absolute left-4 top-4 grid size-10 place-items-center rounded-full bg-white/10 text-ink transition hover:bg-gold hover:text-[#241a0f]"
          >
            <X size={18} />
          </button>
          <img
            src={product.images[activeImage]}
            alt={product.name}
            className="max-h-[90vh] max-w-full rounded-2xl object-contain"
            onClick={(event) => event.stopPropagation()}
          />
          {product.images.length > 1 && (
            <div className="absolute bottom-5 flex items-center gap-3">
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation()
                  setActiveImage((activeImage + product.images.length - 1) % product.images.length)
                }}
                aria-label="تصویر قبلی"
                className="grid size-10 place-items-center rounded-full bg-white/10 text-ink hover:bg-gold hover:text-[#241a0f]"
              >
                <ChevronRight size={18} />
              </button>
              <span className="text-[11px] text-ink-soft">
                {formatNumber(activeImage + 1)} / {formatNumber(product.images.length)}
              </span>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation()
                  setActiveImage((activeImage + 1) % product.images.length)
                }}
                aria-label="تصویر بعدی"
                className="grid size-10 place-items-center rounded-full bg-white/10 text-ink hover:bg-gold hover:text-[#241a0f]"
              >
                <ChevronLeft size={18} />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
