import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ChevronDown } from 'lucide-react'
import { cx } from '../../lib/format'

const clamp01 = (value) => Math.min(1, Math.max(0, value))

export default function CinematicHero() {
  const sectionRef = useRef(null)
  const videoRef = useRef(null)
  const copyRef = useRef(null)
  const hintRef = useRef(null)
  const railRef = useRef(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    const video = videoRef.current
    if (!section || !video) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let duration = 0
    let target = 0
    let shown = 0
    let rafId = 0
    let isReady = false
    let fallbackTimer = 0
    let revealTimer = 0

    video.pause()

    /* متن روی ویدیو با پیشرفت اسکرول محو می‌شود (بدون state ری‌اکت) */
    const paint = (progress) => {
      const copy = copyRef.current
      if (copy) {
        const fade = clamp01(1 - progress / 0.4)
        copy.style.opacity = fade.toFixed(3)
        copy.style.transform = `translate3d(0, ${((1 - fade) * -28).toFixed(2)}px, 0)`
        copy.style.pointerEvents = fade < 0.2 ? 'none' : ''
      }
      const hint = hintRef.current
      if (hint) hint.style.opacity = clamp01(1 - progress / 0.08).toFixed(3)
      const rail = railRef.current
      if (rail) rail.style.transform = `scaleX(${progress.toFixed(4)})`
    }

    const readProgress = () => {
      const rect = section.getBoundingClientRect()
      const scrollable = rect.height - window.innerHeight
      return scrollable > 0 ? clamp01(-rect.top / scrollable) : 0
    }

    /* حلقه‌ی رندر: فقط اینجا currentTime نوشته می‌شود */
    const settle = () => {
      rafId = 0
      target = readProgress()
      paint(target)

      if (!isReady || !duration) return

      const diff = target - shown
      if (Math.abs(diff) < 0.0004) {
        shown = target
      } else {
        shown += diff * 0.22
      }

      const time = shown * duration
      if (!video.seeking && Math.abs(video.currentTime - time) > 0.02) {
        try {
          video.currentTime = time
        } catch {
          /* هنوز قابل جستجو نیست */
        }
      }

      if (Math.abs(target - shown) > 0.0004) rafId = requestAnimationFrame(settle)
    }

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(settle)
    }

    const bufferedEnough = () => {
      if (!video.duration) return false
      const ranges = video.buffered
      return ranges.length > 0 && ranges.end(ranges.length - 1) >= video.duration - 0.35
    }

    const reveal = () => {
      window.clearTimeout(revealTimer)
      setReady(true)
    }

    const markReady = () => {
      if (isReady || !video.duration) return
      isReady = true
      duration = video.duration
      shown = target = readProgress()
      paint(target)
      try {
        video.currentTime = shown * duration
      } catch {
        /* نادیده گرفتن */
      }

      if (typeof video.requestVideoFrameCallback === 'function') {
        video.requestVideoFrameCallback(() => reveal())
        revealTimer = window.setTimeout(reveal, 500)
      } else {
        reveal()
      }
    }

    const onMeta = () => {
      duration = video.duration || 0
      if (bufferedEnough()) markReady()
    }

    const onLoadedData = () => {
      window.clearTimeout(fallbackTimer)
      fallbackTimer = window.setTimeout(() => {
        if (video.readyState >= 2) markReady()
      }, 5000)
    }

    const onProgress = () => {
      if (bufferedEnough()) markReady()
    }

    /* اگر جستجو وسط راه لغو شد، یک پاس اصلاحی دیگر بزن */
    const onSeeked = () => {
      if (!isReady || !duration) return
      if (Math.abs(video.currentTime - target * duration) > 0.05) schedule()
    }

    const onPlay = () => video.pause()

    video.addEventListener('loadedmetadata', onMeta)
    video.addEventListener('loadeddata', onLoadedData)
    video.addEventListener('progress', onProgress)
    video.addEventListener('canplaythrough', onProgress)
    video.addEventListener('seeked', onSeeked)
    video.addEventListener('play', onPlay)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)

    if (video.readyState >= 1) onMeta()
    paint(0)

    if (!reduceMotion) schedule()
    else setReady(true)

    return () => {
      window.clearTimeout(fallbackTimer)
      window.clearTimeout(revealTimer)
      if (rafId) cancelAnimationFrame(rafId)
      video.removeEventListener('loadedmetadata', onMeta)
      video.removeEventListener('loadeddata', onLoadedData)
      video.removeEventListener('progress', onProgress)
      video.removeEventListener('canplaythrough', onProgress)
      video.removeEventListener('seeked', onSeeked)
      video.removeEventListener('play', onPlay)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      aria-label="تجربه سینمایی میلانوشاپ"
      className="relative -mx-4 h-[260vh] sm:-mx-6 sm:h-[300vh] xl:-mx-8"
    >
      <div className="sticky top-0 h-svh w-full overflow-hidden bg-black">
        <video
          ref={videoRef}
          src="/video/hero.mp4"
          poster="/video/hero-poster.jpg"
          className="absolute inset-0 size-full object-cover"
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          tabIndex={-1}
          aria-hidden="true"
        />

        {/* پرده‌های تیره برای خوانایی متن؛ مدل مرکز کادر می‌ماند */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070707] via-black/20 to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-black/55 via-transparent to-black/10" />

        <div className="absolute inset-x-0 bottom-0 z-10 px-5 pb-24 sm:px-10 sm:pb-28 lg:px-14">
          <div ref={copyRef} className="max-w-xl will-change-transform">
            <p className="flex items-center gap-3 text-[11px] font-medium tracking-[0.24em] text-gold/90">
              <span className="h-px w-8 bg-gold/60" />
              کالکشن جدید فصل
            </p>

            <h1 className="mt-4 text-[32px] font-semibold leading-[1.22] text-ink sm:text-[46px] lg:text-[56px] xl:text-[62px]">
              استایل تو،
              <span className="mt-1 block bg-gradient-to-l from-[#E7CFA5] via-[#D9BB8A] to-[#BE9559] bg-clip-text text-transparent">
                امضای توست
              </span>
            </h1>

            <p className="mt-4 max-w-md text-xs leading-7 text-ink/80 sm:text-sm sm:leading-8">
              تجربه‌ای متفاوت از دنیای مد و پوشاک زنانه با MILANOSHOOP
            </p>

            <div className="mt-7">
              <Link to="/shop?sort=newest" className="btn-gold h-12 px-7 text-sm">
                مشاهده جدیدترین محصولات
                <ArrowLeft size={17} />
              </Link>
            </div>
          </div>
        </div>

        {/* راهنمای اسکرول */}
        <div
          ref={hintRef}
          className="pointer-events-none absolute bottom-24 left-6 z-10 hidden flex-col items-center gap-2 text-ink-soft sm:left-10 sm:flex lg:left-14"
        >
          <span className="text-[10px] tracking-[0.22em]">برای آغاز تجربه اسکرول کنید</span>
          <ChevronDown size={16} className="animate-bounce text-gold" />
        </div>

        {/* نوار پیشرفت تجربه */}
        <div className="absolute inset-x-0 bottom-0 z-20 h-[2px] bg-white/10">
          <div
            ref={railRef}
            className="h-full origin-right scale-x-0 bg-gradient-to-l from-[#E7CFA5] to-[#BE9559]"
          />
        </div>

        {/* آماده‌سازی ویدیو */}
        <div
          className={cx(
            'pointer-events-none absolute inset-0 z-20 grid place-items-center bg-black/45 transition-opacity duration-700',
            ready ? 'opacity-0' : 'opacity-100'
          )}
          aria-hidden={ready}
        >
          <div className="flex flex-col items-center gap-3">
            <span className="size-9 animate-spin rounded-full border border-white/15 border-t-gold" />
            <span className="text-[11px] tracking-[0.2em] text-ink-soft">
              آماده‌سازی تجربه سینمایی
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
