import { Link } from 'react-router-dom'
import { CATEGORIES } from '../../data/products'
import { ArrowLeft } from 'lucide-react'
import Reveal from '../ui/Reveal'

export default function CategoryGrid() {
  return (
    <section>
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="eyebrow mb-2">خرید بر اساس دسته</p>
          <h2 className="text-xl font-semibold sm:text-2xl">دسته‌بندی محصولات</h2>
        </div>
        <Link
          to="/shop"
          className="group hidden items-center gap-1.5 text-xs text-ink-soft transition hover:text-gold sm:inline-flex"
        >
          همه دسته‌ها
          <ArrowLeft size={14} className="transition group-hover:-translate-x-1" />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {CATEGORIES.map((category, index) => (
          <Reveal key={category.id} delay={index * 40}>
            <Link
              to={`/shop?category=${category.id}`}
              className="group relative block overflow-hidden rounded-2xl border border-white/[0.06] bg-graphite"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                  className="size-full object-cover opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-1 p-3">
                <span className="text-xs font-medium text-ink">{category.name}</span>
                <ArrowLeft
                  size={14}
                  className="text-gold opacity-0 transition group-hover:-translate-x-0.5 group-hover:opacity-100"
                />
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
