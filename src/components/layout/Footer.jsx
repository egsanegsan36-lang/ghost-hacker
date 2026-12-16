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
    <footer className="mt-16 border-t border-white/[0.06] pt-12">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" aria-label="میلانوشاپ">
            <span className="font-display text-2xl tracking-[0.16em] text-ink">MILANO</span>
            <span className="font-display text-2xl tracking-[0.16em] text-gold">SHOP</span>
          </Link>
          <p className="mt-4 max-w-xs text-xs leading-6 text-ink-soft">
            میلانوشاپ، بوتیک آنلاین پوشاک لوکس زنانه؛ مجموعه‌ای منتخب از مانتو، پالتو، پیراهن و
            اکسسوری با طراحی مینیمال و کیفیت ممتاز برای بانوانی که به جزئیات اهمیت می‌دهند.
          </p>
          <div className="mt-5 flex items-center gap-2">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="اینستاگرام میلانوشاپ"
              className="icon-btn size-9 border border-white/10 bg-transparent hover:border-gold"
            >
              <Instagram size={15} />
            </a>
            <a
              href="https://t.me"
              target="_blank"
              rel="noreferrer"
              aria-label="تلگرام میلانوشاپ"
              className="icon-btn size-9 border border-white/10 bg-transparent hover:border-gold"
            >
              <Send size={15} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-semibold tracking-wider text-ink">فروشگاه</h3>
          <ul className="flex flex-col gap-2.5">
            {FOOTER_LINKS.shop.map((link) => (
              <li key={`${link.to}-${link.label}`}>
                <Link to={link.to} className="text-xs text-ink-soft transition hover:text-gold">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-semibold tracking-wider text-ink">خدمات مشتریان</h3>
          <ul className="flex flex-col gap-2.5">
            {FOOTER_LINKS.services.map((link) => (
              <li key={`${link.to}-${link.label}`}>
                <Link to={link.to} className="text-xs text-ink-soft transition hover:text-gold">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-semibold tracking-wider text-ink">ارتباط با ما</h3>
          <ul className="flex flex-col gap-3 text-xs text-ink-soft">
            <li className="flex items-center gap-2">
              <Phone size={14} className="text-gold" />
              <a href="tel:+982191001000" className="transition hover:text-gold" dir="ltr">
                ۰۲۱ ۹۱۰۰ ۱۰۰۰
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={14} className="text-gold" />
              <a href="mailto:care@milanoshoop.com" className="transition hover:text-gold" dir="ltr">
                care@milanoshoop.com
              </a>
            </li>
            <li className="flex items-start gap-2 leading-6">
              <MapPin size={14} className="mt-1 shrink-0 text-gold" />
              تهران، خیابان ولیعصر، برج میلانو، طبقه دوم
            </li>
          </ul>

          <form onSubmit={submit} className="mt-5">
            <label htmlFor="newsletter" className="mb-2 block text-[11px] text-ink-soft">
              از جدیدترین محصولات و تخفیف‌ها باخبر شوید.
            </label>
            <div className="flex items-center gap-2">
              <input
                id="newsletter"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="ایمیل شما"
                className="h-10 min-w-0 flex-1 rounded-full border border-white/10 bg-[#1b1b1b] px-4 text-xs text-ink outline-none transition placeholder:text-ink-soft/70 focus:border-gold/60"
              />
              <button type="submit" className="btn-gold h-10 shrink-0 px-4 text-[11px]">
                عضویت
              </button>
            </div>
            {sent && <p className="mt-2 text-[11px] text-gold">عضویت شما ثبت شد. سپاسگزاریم.</p>}
          </form>
        </div>
      </div>

      <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] py-6 text-[11px] text-ink-soft sm:flex-row">
        <p>© ۱۴۰۵ میلانوشاپ — تمامی حقوق محفوظ است.</p>
        <p>طراحی شده با عشق برای استایل ماندگار</p>
      </div>
    </footer>
  )
}
