import { useState } from 'react'
import { Mail } from 'lucide-react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const submit = (event) => {
    event.preventDefault()
    if (!email.trim()) return
    setSent(true)
    setEmail('')
  }

  return (
    <section className="relative overflow-hidden rounded-[30px] border border-gold/20 bg-[radial-gradient(120%_140%_at_85%_0%,rgba(198,161,107,0.18),transparent_55%)] px-6 py-10 text-center sm:px-10 sm:py-12">
      <span className="mx-auto grid size-12 place-items-center rounded-full bg-gold/12 text-gold">
        <Mail size={20} strokeWidth={1.6} />
      </span>
      <h2 className="mt-4 text-xl font-semibold sm:text-2xl">از جدیدترین محصولات و تخفیف‌ها باخبر شوید</h2>
      <p className="mx-auto mt-2 max-w-md text-xs leading-6 text-ink-soft">
        عضویت در خبرنامه میلانوشاپ؛ دسترسی زودتر به مجموعه‌های فصل، تخفیف‌های ویژه و پیشنهادهای
        استایلیست.
      </p>

      <form onSubmit={submit} className="mx-auto mt-6 flex max-w-md flex-col gap-2 sm:flex-row">
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="ایمیل خود را وارد کنید"
          aria-label="ایمیل برای عضویت در خبرنامه"
          className="h-12 flex-1 rounded-full border border-white/10 bg-[#1b1b1b] px-5 text-xs text-ink outline-none transition placeholder:text-ink-soft/70 focus:border-gold/60 focus:ring-2 focus:ring-gold/10"
        />
        <button type="submit" className="btn-gold h-12 shrink-0 px-7 text-xs">
          عضویت در خبرنامه
        </button>
      </form>
      {sent && <p className="mt-3 text-[11px] text-gold">عضویت شما با موفقیت ثبت شد.</p>}
    </section>
  )
}
