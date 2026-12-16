import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center rounded-[26px] border border-white/[0.06] bg-graphite/30 px-6 py-24 text-center">
      <p className="font-display text-6xl text-gold">۴۰۴</p>
      <h1 className="mt-4 text-lg font-semibold">این صفحه پیدا نشد</h1>
      <p className="mt-2 max-w-sm text-xs leading-6 text-ink-soft">
        ممکن است آدرس تغییر کرده باشد یا محصول حذف شده باشد.
      </p>
      <div className="mt-6 flex gap-2">
        <Link to="/" className="btn-gold h-11 px-6 text-xs">
          صفحه اصلی
        </Link>
        <Link to="/shop" className="btn-outline h-11 px-6 text-xs">
          فروشگاه
        </Link>
      </div>
    </div>
  )
}
