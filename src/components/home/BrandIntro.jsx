import { Link } from 'react-router-dom'
import Reveal from '../ui/Reveal'

const STATS = [
  { value: '۱۲', label: 'سال تجربه در پوشاک لوکس' },
  { value: '۲۴', label: 'ساعت پاسخگویی به سفارش' },
  { value: '۹۸٪', label: 'رضایت مشتریان' }
]

export default function BrandIntro() {
  return (
    <Reveal>
      <section className="grid items-center gap-8 rounded-[30px] border border-white/[0.06] bg-graphite/30 p-4 sm:p-6 lg:grid-cols-2 lg:gap-12 lg:p-8">
        <div className="relative overflow-hidden rounded-[24px]">
          <img
            src="/images/trench-detail.jpg"
            alt="جزئیات دوخت میلانوشاپ"
            loading="lazy"
            className="aspect-[4/3] w-full object-cover"
          />
          <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
        </div>

        <div>
          <p className="eyebrow">درباره میلانوشاپ</p>
          <h2 className="mt-3 text-2xl font-semibold leading-snug sm:text-3xl">
            لوکس، به معنای سادگیِ درست
          </h2>
          <p className="mt-4 text-xs leading-7 text-ink-soft">
            هر قطعه در میلانوشاپ با وسواس انتخاب می‌شود؛ از پارچه‌ای که لمس می‌شود تا دوختی که
            سال‌ها می‌ماند. باور داریم استایل ماندگار از جزئیات کوچک ساخته می‌شود، نه از شلوغی.
          </p>

          <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/[0.07] pt-6">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-2xl text-gold">{stat.value}</p>
                <p className="mt-1 text-[10px] leading-5 text-ink-soft">{stat.label}</p>
              </div>
            ))}
          </div>

          <Link to="/about" className="btn-outline mt-6 h-11 px-6 text-xs">
            داستان برند ما
          </Link>
        </div>
      </section>
    </Reveal>
  )
}
