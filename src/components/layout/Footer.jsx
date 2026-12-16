import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Instagram, Mail, MapPin, Phone, Send } from 'lucide-react'
import { FOOTER_LINKS } from '../../data/site'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const submit = (event) => {
    event.preventDefault()
    if (!email.trim()) return
    setSent(true)
    setEmail('')
  }

  return (
    <footer className="-mx-4 mt-16 bg-ink px-4 pb-6 pt-12 text-white sm:-mx-6 sm:px-6 xl:-mx-8 xl:px-8">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" aria-label="میلانوشاپ">
            <span className="font-display text-2xl tracking-[0.16em] text-white">MILANO</span>
            <span className="font-display text-2xl tracking-[0.16em] text-beige">SHOP</span>
          </Link>
          <p className="mt-4 max-w-xs text-[11px] leading-6 text-white/55">
            بوتیک آنلاین پوشاک لوکس زنانه؛ مجموعه‌ای منتخب از مانتو، پالتو، پیراهن و اکسسوری با
            طراحی مینیمال و کیفیت ممتاز.
          </p>
          <div className="mt-5 flex items-center gap-2">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="اینستاگرام میلانوشاپ"
              className="grid size-9 place-items-center rounded-full border border-white/15 text-white/80 transition hover:border-white hover:text-white"
            >
              <Instagram size={15} />
            </a>
            <a
              href="https://t.me"
              target="_blank"
              rel="noreferrer"
              aria-label="تلگرام میلانوشاپ"
              className="grid size-9 place-items-center rounded-full border border-white/15 text-white/80 transition hover:border-white hover:text-white"
            >
              <Send size={15} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-[11px] font-semibold tracking-wider text-white">لینک‌های سریع</h3>
          <ul className="flex flex-col gap-2.5">
            {FOOTER_LINKS.shop.map((link) => (
              <li key={`${link.to}-${link.label}`}>
                <Link to={link.to} className="text-[11px] text-white/55 transition hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-[11px] font-semibold tracking-wider text-white">
            خدمات مشتریان
          </h3>
          <ul className="flex flex-col gap-2.5">
            {FOOTER_LINKS.services.map((link) => (
              <li key={`${link.to}-${link.label}`}>
                <Link to={link.to} className="text-[11px] text-white/55 transition hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-[11px] font-semibold tracking-wider text-white">
            عضویت در خبرنامه
          </h3>
          <p className="mb-3 text-[11px] leading-6 text-white/55">
            از جدیدترین محصولات و تخفیف‌ها باخبر شوید.
          </p>
          <form onSubmit={submit}>
            <div className="flex items-center gap-2">
              <input
                id="newsletter"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="ایمیل شما"
                aria-label="ایمیل برای عضویت در خبرنامه"
                className="h-10 min-w-0 flex-1 rounded-full border border-white/15 bg-white/5 px-4 text-[11px] text-white outline-none transition placeholder:text-white/40 focus:border-white/40"
              />
              <button
                type="submit"
                className="h-10 shrink-0 rounded-full bg-white px-4 text-[11px] font-medium text-ink transition hover:bg-white/90"
              >
                عضویت
              </button>
            </div>
            {sent && <p className="mt-2 text-[11px] text-white/70">عضویت شما ثبت شد. سپاسگزاریم.</p>}
          </form>

          <ul className="mt-5 flex flex-col gap-2.5 text-[11px] text-white/55">
            <li className="flex items-center gap-2">
              <Phone size={13} className="text-white/40" />
              <a href="tel:+982191001000" className="transition hover:text-white" dir="ltr">
                ۰۲۱ ۹۱۰۰ ۱۰۰۰
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={13} className="text-white/40" />
              <a
                href="mailto:care@milanoshoop.com"
                className="transition hover:text-white"
                dir="ltr"
              >
                care@milanoshoop.com
              </a>
            </li>
            <li className="flex items-start gap-2 leading-6">
              <MapPin size={13} className="mt-1 shrink-0 text-white/40" />
              تهران، خیابان ولیعصر، برج میلانو، طبقه دوم
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-5 text-[10px] text-white/45 sm:flex-row">
        <p>© ۱۴۰۵ میلانوشاپ — تمامی حقوق محفوظ است.</p>
        <div className="flex items-center gap-4">
          <Link to="/terms" className="transition hover:text-white">
            قوانین و مقررات
          </Link>
          <Link to="/returns" className="transition hover:text-white">
            شرایط بازگشت
          </Link>
        </div>
      </div>
    </footer>
  )
}
