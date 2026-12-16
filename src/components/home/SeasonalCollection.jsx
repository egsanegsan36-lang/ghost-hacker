import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Reveal from '../ui/Reveal'

export default function SeasonalCollection() {
  return (
    <Reveal>
      <section className="relative overflow-hidden rounded-[30px] border border-line">
        <img
          src="/images/puffer.jpg"
          alt="مجموعه پاییز و زمستان"
          loading="lazy"
          className="absolute inset-0 size-full object-cover object-[50%_22%]"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-black/90 via-black/60 to-black/10" />

        <div className="relative flex min-h-[380px] items-center sm:min-h-[440px]">
          <div className="max-w-md p-8 sm:p-12 lg:py-16">
            <p className="text-[10px] tracking-[0.26em] text-white/75">مجموعه فصل</p>
            <h2 className="mt-3 font-display text-[32px] leading-tight text-white sm:text-[42px]">
              مجموعه پاییز و زمستان
              <span className="block text-white/80">۱۴۰۵</span>
            </h2>
            <p className="mt-4 text-xs leading-7 text-white/80">
              پارچه‌های گرم، برش‌های راسته و رنگ‌های خاکی؛ روایتی آرام از زمستانی که با ظرافت آغاز
              می‌شود. منتخبی از پالتوها، مانتوها و بافت‌های فصل.
            </p>
            <Link to="/shop?category=coat" className="btn-gold mt-6 h-11 px-6 text-xs">
              مشاهده مجموعه
              <ArrowLeft size={15} />
            </Link>
          </div>
        </div>
      </section>
    </Reveal>
  )
}
