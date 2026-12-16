import { Link } from 'react-router-dom'
import { CATEGORIES } from '../../data/products'
import { ArrowLeft } from 'lucide-react'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

const COLLECTIONS = ['coat', 'dress', 'bag', 'shoes']

export default function CategoryGrid() {
  const items = COLLECTIONS.map((id) => CATEGORIES.find((category) => category.id === id)).filter(
    Boolean
  )

  return (
    <section>
      <SectionHeading
        eyebrow="کالکشن ما"
        title="کالکشن بهار"
        description="سبک، شیک و کامل برای تو."
        align="center"
        linkTo="/shop"
        linkLabel="همه دسته‌ها"
      />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {items.map((category, index) => (
          <Reveal key={category.id} delay={index * 40}>
            <Link
              to={`/shop?category=${category.id}`}
              className="group relative block overflow-hidden rounded-xl bg-graphite"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                  className="size-full object-cover transition duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4">
                <div>
                  <p className="font-display text-lg leading-tight text-white">{category.name}</p>
                  <span className="mt-1 inline-flex items-center gap-1 text-[10px] text-white/80">
                    خرید
                    <ArrowLeft size={12} className="transition group-hover:-translate-x-0.5" />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
