import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Reveal from '../ui/Reveal'

export default function PromoBanners() {
  return (
    <Reveal>
      <section className="grid gap-4 sm:grid-cols-2">
        <Link
          to="/shop?sort=priceAsc"
          className="group relative block overflow-hidden rounded-xl bg-graphite"
        >
          <div className="aspect-[4/3] sm:aspect-[16/10]">
            <img
              src="/images/dress-beige.jpg"
              alt="حراج فصل میلانوشاپ"
              loading="lazy"
              className="size-full object-cover object-[50%_25%] transition duration-700 group-hover:scale-[1.04]"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-l from-black/85 via-black/55 to-black/10" />
          <div className="absolute inset-0 flex flex-col justify-center gap-3 p-6 text-white sm:p-8">
            <p className="text-[10px] tracking-[0.26em] text-white/80">حراج فصل</p>
            <h3 className="font-display text-[26px] font-medium leading-tight sm:text-[32px]">
              تا ۵۰٪ تخفیف
            </h3>
            <p className="max-w-[16rem] text-[11px] leading-6 text-white/80">
              فرصت محدود برای خرید منتخبی از قطعات محبوب با تخفیف ویژه.
            </p>
            <span className="mt-1 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[11px] font-medium text-ink transition group-hover:bg-white/90">
              خرید تخفیف‌ها
              <ArrowLeft size={14} />
            </span>
          </div>
        </Link>

        <Link
          to="/about"
          className="group relative block overflow-hidden rounded-xl bg-graphite"
        >
          <div className="aspect-[4/3] sm:aspect-[16/10]">
            <img
              src="/images/manto.jpg"
              alt="کیفیت ممتاز میلانوشاپ"
              loading="lazy"
              className="size-full object-cover object-[50%_20%] transition duration-700 group-hover:scale-[1.04]"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-l from-white/95 via-white/70 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-center gap-3 p-6 text-ink sm:p-8">
            <p className="text-[10px] tracking-[0.26em] text-ink-soft">کیفیت ممتاز</p>
            <h3 className="font-display text-[26px] font-medium leading-tight sm:text-[32px]">
              ماندگار در جزئیات
            </h3>
            <p className="max-w-[16rem] text-[11px] leading-6 text-ink-soft">
              پارچه‌های منتخب، دوخت دقیق و فرمی که سال‌ها می‌ماند.
            </p>
            <span className="mt-1 inline-flex w-fit items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[11px] font-medium text-white transition group-hover:bg-black">
              بیشتر بدانید
              <ArrowLeft size={14} />
            </span>
          </div>
        </Link>
      </section>
    </Reveal>
  )
}
