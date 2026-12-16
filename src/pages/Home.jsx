import { bestSellers, newArrivals } from '../data/products'
import CinematicHero from '../components/home/CinematicHero'
import BoutiqueShowcase from '../components/home/BoutiqueShowcase'
import CategoryGrid from '../components/home/CategoryGrid'
import SeasonalCollection from '../components/home/SeasonalCollection'
import BrandIntro from '../components/home/BrandIntro'
import Newsletter from '../components/home/Newsletter'
import ProductCarousel from '../components/product/ProductCarousel'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'

export default function Home() {
  return (
    <div className="flex flex-col gap-14 pb-4">
      <CinematicHero />

      <BoutiqueShowcase />

      <Reveal>
        <section>
          <SectionHeading
            eyebrow="تازه رسیده"
            title="جدیدترین محصولات"
            description="آخرین قطعاتی که به بوتیک اضافه شده‌اند."
            linkTo="/shop?sort=newest"
          />
          <ProductCarousel products={newArrivals} />
        </section>
      </Reveal>

      <CategoryGrid />
      <SeasonalCollection />

      <Reveal>
        <section>
          <SectionHeading
            eyebrow="محبوب‌ترین‌ها"
            title="پرفروش‌ترین محصولات"
            description="انتخاب مشتریان میلانوشاپ در این فصل."
            linkTo="/shop?sort=popular"
          />
          <ProductCarousel products={bestSellers} />
        </section>
      </Reveal>

      <BrandIntro />
      <Newsletter />
    </div>
  )
}
