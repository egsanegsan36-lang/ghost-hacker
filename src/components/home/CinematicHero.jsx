import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function CinematicHero() {
  const videoRef = useRef(null)
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduceMotion(query.matches)
    sync()
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (reduceMotion) {
      video.pause()
      return
    }
    const attempt = video.play()
    if (attempt && typeof attempt.catch === 'function') attempt.catch(() => {})
  }, [reduceMotion])

  return (
    <section
      aria-label="تجربه سینمایی میلانوشاپ"
      className="relative -mx-4 overflow-hidden bg-graphite sm:-mx-6 xl:-mx-8"
    >
      {/* کادر ویدیو دقیقاً هم‌نسبت با فایل است تا هیچ بخشی از تصویر بریده نشود */}
      <div className="relative aspect-[1080/816] w-full overflow-hidden">
        <video
          ref={videoRef}
          src="/video/hero.mp4"
          poster="/video/hero-poster.jpg"
          className="absolute inset-0 size-full object-cover"
          autoPlay={!reduceMotion}
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          tabIndex={-1}
          aria-hidden="true"
        />

        {/* پرده‌ی روشن سمت متن تا تایپوگرافی تیره روی تصویر خوانا بماند */}
        <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-l from-white via-white/75 to-transparent lg:block" />
      </div>

      <div className="relative z-10 px-6 pb-10 pt-6 sm:px-10 lg:absolute lg:inset-y-0 lg:right-0 lg:flex lg:max-w-[560px] lg:flex-col lg:justify-center lg:pb-0 lg:pt-0 lg:pe-16 lg:ps-0">
        <p className="flex items-center gap-3 text-[10px] font-medium tracking-[0.26em] text-ink-soft">
          <span className="h-px w-8 bg-ink/30" />
          کالکشن جدید فصل
        </p>

        <h1 className="mt-4 font-display text-[40px] font-medium leading-[1.05] text-ink sm:text-[54px] lg:text-[62px]">
          استایل.
          <span className="mt-1 block">بازتعریف‌شده.</span>
        </h1>

        <p className="mt-4 max-w-sm text-xs leading-7 text-ink-soft sm:text-sm sm:leading-8">
          جدیدترین ترندهای فصل با کیفیت ممتاز و طراحی مدرن؛ منتخبی از میلانوشاپ برای استایلی که
          ماندگار می‌شود.
        </p>

        <div className="mt-7">
          <Link to="/shop?sort=newest" className="btn-gold h-12 px-7 text-sm">
            خرید کالکشن
            <ArrowLeft size={17} />
          </Link>
        </div>
      </div>
    </section>
  )
}
