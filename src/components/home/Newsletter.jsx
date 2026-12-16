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
    <section className="rounded-2xl border border-line bg-graphite/60 px-6 py-10 text-center sm:px-10 sm:py-12">
      <span className="mx-auto grid size-11 place-items-center rounded-full border border-line bg-white text-ink">
        <Mail size={18} strokeWidth={1.6} />
      </span>
      <h2 className="mt-4 font-display text-2xl font-medium sm:text-[30px]">
        از جدیدترین محصولات باخبر شوید
      </h2>
      <p className="mx-auto mt-2 max-w-md text-[11px] leading-6 text-ink-soft">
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
          className="h-12 flex-1 rounded-full border border-line bg-white px-5 text-[11px] text-ink outline-none transition placeholder:text-ink-soft/70 focus:border-ink/30"
        />
        <button type="submit" className="btn-gold h-12 shrink-0 px-7 text-[11px]">
          عضویت در خبرنامه
        </button>
      </form>
      {sent && <p className="mt-3 text-[11px] text-ink">عضویت شما با موفقیت ثبت شد.</p>}
    </section>
  )
}
