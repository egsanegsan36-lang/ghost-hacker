import { bestSellers, newArrivals } from '../data/products'
import CinematicHero from '../components/home/CinematicHero'
import BoutiqueShowcase from '../components/home/BoutiqueShowcase'
import CategoryGrid from '../components/home/CategoryGrid'
import PromoBanners from '../components/home/PromoBanners'
import BrandIntro from '../components/home/BrandIntro'
import Newsletter from '../components/home/Newsletter'
import BenefitsStrip from '../components/home/BenefitsStrip'
import ProductCarousel from '../components/product/ProductCarousel'
import ProductGrid from '../components/product/ProductGrid'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'

export default function Home() {
  return (
    <div className="flex flex-col gap-14 pb-4">
      <CinematicHero />

      <BenefitsStrip />

      <Reveal>
        <section>
          <SectionHeading
            eyebrow="پرطرفدار این روزها"
            title="جدیدترین محصولات"
            description="استایل تازه، طراحی ماندگار."
            align="center"
            linkTo="/shop?sort=newest"
            linkLabel="مشاهده همه محصولات"
          />
          <ProductGrid products={newArrivals.slice(0, 8)} />
        </section>
      </Reveal>

      <PromoBanners />

      <CategoryGrid />

      <BoutiqueShowcase />

      <Reveal>
        <section>
          <SectionHeading
            eyebrow="انتخاب مشتریان"
            title="پرفروش‌ترین محصولات"
            description="محبوب‌ترین قطعات میلانوشاپ در این فصل."
            align="center"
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
