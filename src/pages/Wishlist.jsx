import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { getProduct } from '../data/products'
import { useStore } from '../store/StoreContext'
import ProductCard from '../components/product/ProductCard'

export default function Wishlist() {
  const { wishlist } = useStore()
  const products = wishlist.map(getProduct).filter(Boolean)

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-[26px] border border-white/[0.06] bg-graphite/30 px-6 py-20 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-gold/10 text-gold">
          <Heart size={26} strokeWidth={1.5} />
        </span>
        <h1 className="mt-5 text-lg font-semibold">لیست علاقه‌مندی‌های شما خالی است</h1>
        <p className="mt-2 max-w-sm text-xs leading-6 text-ink-soft">
          محصولات مورد علاقه‌تان را با زدن قلب ذخیره کنید تا بعداً راحت‌تر پیدایشان کنید.
        </p>
        <Link to="/shop" className="btn-gold mt-6 h-11 px-6 text-xs">
          کشف محصولات
        </Link>
      </div>
    )
  }

  return (
    <div className="pb-4">
      <div className="mb-6">
        <p className="eyebrow">ذخیره‌شده‌ها</p>
        <h1 className="mt-2 text-2xl font-semibold sm:text-3xl">علاقه‌مندی‌های من</h1>
        <p className="mt-2 text-xs text-ink-soft">
          {new Intl.NumberFormat('fa-IR').format(products.length)} محصول ذخیره شده است
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
