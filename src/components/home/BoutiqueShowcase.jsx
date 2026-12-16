import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ShoppingBag, Zap } from 'lucide-react'
import { featuredProduct, recommendedProducts } from '../../data/products'
import { useStore } from '../../store/StoreContext'
import FeaturedCard from './FeaturedCard'
import BenefitsStrip from './BenefitsStrip'
import ProductCarousel from '../product/ProductCarousel'
import SectionHeading from '../ui/SectionHeading'

export default function BoutiqueShowcase() {
  const { addToCart } = useStore()
  const navigate = useNavigate()
  const [size, setSize] = useState('M')
  const [color, setColor] = useState(featuredProduct.colors[0].name)

  const addFeatured = () => addToCart(featuredProduct, { size, color })

  const buyNow = () => {
    addFeatured()
    navigate('/checkout')
  }

  return (
    <section className="flex flex-col gap-6">
      <FeaturedCard
        size={size}
        color={color}
        onSizeChange={setSize}
        onColorChange={setColor}
      />

      <div>
        <SectionHeading
          eyebrow="پیشنهاد استایلیست"
          title="شاید این محصولات را هم بپسندید"
          linkTo="/shop"
        />
        <ProductCarousel products={recommendedProducts} />
      </div>

      <BenefitsStrip />

      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={addFeatured} className="btn-gold h-14 flex-[1.6] text-sm">
          <ShoppingBag size={18} />
          افزودن به سبد خرید
        </button>
        <button type="button" onClick={buyNow} className="btn-dark h-14 flex-1 text-sm">
          <Zap size={16} className="text-gold" />
          خرید فوری
        </button>
      </div>
    </section>
  )
}
