import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Clock, Mail, MapPin, Phone, Send } from 'lucide-react'
import { SIZE_GUIDE } from '../data/site'
import { cx } from '../lib/format'

function PageShell({ eyebrow, title, description, children }) {
  return (
    <div className="mx-auto max-w-3xl pb-4">
      <div className="mb-6">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-2 text-2xl font-semibold sm:text-3xl">{title}</h1>
        {description && <p className="mt-3 text-xs leading-7 text-ink-soft">{description}</p>}
      </div>
      {children}
    </div>
  )
}

export function About() {
  return (
    <PageShell
      eyebrow="درباره ما"
      title="میلانوشاپ؛ بوتیک لوکس زنانه"
      description="میلانوشاپ از یک باور ساده شکل گرفت: پوشاک لوکس نباید پرصدا باشد. ما قطعاتی را انتخاب می‌کنیم که سال‌ها همراه شما بمانند — با پارچه‌ای که کیفیتش را حس می‌کنید و برشی که فرم بدن را زیباتر نشان می‌دهد."
    >
      <div className="overflow-hidden rounded-[26px] border border-white/[0.06]">
        <img src="/images/trench-hero.jpg" alt="مجموعه میلانوشاپ" className="aspect-[16/10] w-full object-cover object-[50%_20%]" />
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {[
          { title: 'انتخاب با وسواس', text: 'هر قطعه پیش از ورود به بوتیک از نظر جنس، دوخت و فرم بررسی می‌شود.' },
          { title: 'طراحی مینیمال', text: 'تمرکز ما بر خطوط ساده و رنگ‌های خاکی است؛ چیزی که هرگز از مد نمی‌افتد.' },
          { title: 'تجربه‌ی آرام', text: 'از بسته‌بندی تا پشتیبانی، همه‌چیز برای خریدی بی‌دغدغه طراحی شده است.' }
        ].map((item) => (
          <div key={item.title} className="rounded-[22px] border border-white/[0.06] bg-graphite/30 p-4">
            <h2 className="text-xs font-medium text-gold">{item.title}</h2>
            <p className="mt-2 text-[11px] leading-6 text-ink-soft">{item.text}</p>
          </div>
        ))}
      </div>

      <Link to="/shop" className="btn-gold mt-6 h-11 px-6 text-xs">
        مشاهده مجموعه‌ها
      </Link>
    </PageShell>
  )
}

export function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  return (
    <PageShell
      eyebrow="تماس با ما"
      title="همیشه در دسترس شما"
      description="برای سوال درباره سفارش، سایز یا استایل، تیم پشتیبانی میلانوشاپ هر روز از ۹ تا ۲۱ پاسخگوی شماست."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-[24px] border border-white/[0.06] bg-graphite/30 p-5">
          <h2 className="mb-4 text-sm font-semibold">راه‌های ارتباطی</h2>
          <ul className="flex flex-col gap-3 text-[11px] text-ink-soft">
            <li className="flex items-center gap-2">
              <Phone size={14} className="text-gold" />
              <a href="tel:+982191001000" dir="ltr" className="transition hover:text-gold">
                ۰۲۱ ۹۱۰۰ ۱۰۰۰
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={14} className="text-gold" />
              <a href="mailto:care@milanoshoop.com" dir="ltr" className="transition hover:text-gold">
                care@milanoshoop.com
              </a>
            </li>
            <li className="flex items-start gap-2 leading-6">
              <MapPin size={14} className="mt-1 shrink-0 text-gold" />
              تهران، خیابان ولیعصر، برج میلانو، طبقه دوم
            </li>
            <li className="flex items-center gap-2">
              <Clock size={14} className="text-gold" />
              هر روز از ۹ صبح تا ۹ شب
            </li>
          </ul>
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault()
            setSent(true)
            setForm({ name: '', email: '', message: '' })
          }}
          className="rounded-[24px] border border-white/[0.06] bg-surface p-5"
        >
          <h2 className="mb-4 text-sm font-semibold">ارسال پیام</h2>
          <div className="flex flex-col gap-3">
            <input
              required
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              className="field"
              placeholder="نام شما"
            />
            <input
              required
              type="email"
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
              className="field"
              placeholder="ایمیل یا شماره تماس"
              dir="ltr"
            />
            <textarea
              required
              rows={4}
              value={form.message}
              onChange={(event) => setForm({ ...form, message: event.target.value })}
              className="field resize-none"
              placeholder="پیام شما"
            />
            <button type="submit" className="btn-gold h-11 gap-2 text-xs">
              <Send size={14} />
              ارسال پیام
            </button>
            {sent && <p className="text-[11px] text-gold">پیام شما ثبت شد؛ به‌زودی پاسخ می‌دهیم.</p>}
          </div>
        </form>
      </div>
    </PageShell>
  )
}

const FAQ_ITEMS = [
  {
    q: 'ارسال سفارش چقدر زمان می‌برد؟',
    a: 'سفارش‌های تهران در ۲۴ ساعت و سایر شهرها بین ۲ تا ۴ روز کاری به دست شما می‌رسد.'
  },
  {
    q: 'هزینه ارسال چگونه محاسبه می‌شود؟',
    a: 'برای سفارش‌های بالای ۲ میلیون تومان ارسال رایگان است. در غیر این صورت هزینه ارسال در صفحه پرداخت نمایش داده می‌شود.'
  },
  {
    q: 'اگر سایز مناسب نبود چه کنم؟',
    a: 'تا ۷ روز پس از دریافت، در صورت نداشتن اثر استفاده، می‌توانید تعویض سایز یا بازگشت کالا را از طریق پشتیبانی درخواست کنید.'
  },
  {
    q: 'امکان پرداخت در محل وجود دارد؟',
    a: 'بله، برای شهرهای منتخب امکان پرداخت در محل هنگام تحویل فراهم است.'
  },
  {
    q: 'محصولات اصل هستند؟',
    a: 'تمام قطعات میلانوشاپ از تأمین‌کنندگان معتبر تهیه و پیش از ارسال کنترل کیفیت می‌شوند.'
  }
]

export function Faq() {
  return (
    <PageShell
      eyebrow="پشتیبانی"
      title="سوالات متداول"
      description="پاسخ پرتکرارترین سوال‌های مشتریان میلانوشاپ."
    >
      <div className="flex flex-col gap-2">
        {FAQ_ITEMS.map((item) => (
          <details
            key={item.q}
            className="group rounded-[20px] border border-white/[0.06] bg-graphite/30 px-4 py-3 transition open:border-gold/30"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-xs text-ink">
              {item.q}
              <span className="text-gold transition group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 text-[11px] leading-6 text-ink-soft">{item.a}</p>
          </details>
        ))}
      </div>
    </PageShell>
  )
}

export function SizeGuide() {
  return (
    <PageShell
      eyebrow="راهنما"
      title="راهنمای سایز"
      description="اندازه‌ها بر حسب سانتی‌متر و دور بدن است. در صورت تردید بین دو سایز، سایز بزرگ‌تر را انتخاب کنید."
    >
      <div className="overflow-hidden rounded-[22px] border border-white/[0.06]">
        <table className="w-full text-center text-[11px]">
          <thead className="bg-graphite/60 text-ink">
            <tr>
              <th className="px-3 py-3 font-medium">سایز</th>
              <th className="px-3 py-3 font-medium">دور سینه</th>
              <th className="px-3 py-3 font-medium">دور کمر</th>
              <th className="px-3 py-3 font-medium">دور باسن</th>
            </tr>
          </thead>
          <tbody>
            {SIZE_GUIDE.map((row, index) => (
              <tr
                key={row.size}
                className={cx(index % 2 === 0 ? 'bg-graphite/20' : 'bg-graphite/40', 'text-ink-soft')}
              >
                <td className="px-3 py-3 font-medium text-gold">{row.size}</td>
                <td className="px-3 py-3">{row.bust}</td>
                <td className="px-3 py-3">{row.waist}</td>
                <td className="px-3 py-3">{row.hip}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 rounded-[22px] border border-white/[0.06] bg-graphite/30 p-4 text-[11px] leading-6 text-ink-soft">
        <p className="mb-2 font-medium text-ink">نکات اندازه‌گیری</p>
        <p>با متر پارچه‌ای و لباس چسبان اندازه بگیرید. متر نباید کشیده یا شل باشد.</p>
      </div>
    </PageShell>
  )
}

export function Returns() {
  return (
    <PageShell
      eyebrow="خدمات مشتریان"
      title="شرایط بازگشت کالا"
      description="خرید شما در میلانوشاپ بدون ریسک است؛ اگر کالا مطابق انتظارتان نبود، تا ۷ روز آن را بازگردانید."
    >
      <div className="flex flex-col gap-3">
        {[
          { title: 'مهلت بازگشت', text: 'تا ۷ روز پس از دریافت سفارش، امکان درخواست بازگشت یا تعویض وجود دارد.' },
          { title: 'شرایط کالا', text: 'کالا باید بدون اثر استفاده، شسته‌نشده و با برچسب اصلی باشد.' },
          { title: 'مراحل درخواست', text: 'با پشتیبانی تماس بگیرید یا از بخش پیگیری سفارش درخواست خود را ثبت کنید.' },
          { title: 'بازگشت وجه', text: 'پس از تأیید کارشناس، مبلغ حداکثر تا ۷۲ ساعت کاری به حساب شما بازمی‌گردد.' }
        ].map((item) => (
          <div key={item.title} className="rounded-[20px] border border-white/[0.06] bg-graphite/30 p-4">
            <h2 className="text-xs font-medium text-gold">{item.title}</h2>
            <p className="mt-2 text-[11px] leading-6 text-ink-soft">{item.text}</p>
          </div>
        ))}
      </div>
    </PageShell>
  )
}

export function Terms() {
  return (
    <PageShell
      eyebrow="قوانین"
      title="قوانین و مقررات"
      description="استفاده از خدمات میلانوشاپ به معنای پذیرش قوانین زیر است."
    >
      <div className="flex flex-col gap-4 rounded-[24px] border border-white/[0.06] bg-graphite/30 p-5 text-[11px] leading-7 text-ink-soft">
        <p>
          <span className="text-ink">۱. ثبت سفارش:</span> با ثبت سفارش، اطلاعات وارد شده توسط
          خریدار تأیید می‌شود. مسئولیت صحت آدرس و شماره تماس با خریدار است.
        </p>
        <p>
          <span className="text-ink">۲. قیمت‌ها:</span> تمام قیمت‌ها به تومان و شامل مالیات بر ارزش
          افزوده است. میلانوشاپ حق تغییر قیمت‌ها را پیش از ثبت نهایی سفارش محفوظ می‌دارد.
        </p>
        <p>
          <span className="text-ink">۳. مالکیت معنوی:</span> تمام تصاویر، متن‌ها و طراحی این وب‌سایت
          متعلق به میلانوشاپ است و استفاده از آن‌ها بدون اجازه کتبی مجاز نیست.
        </p>
        <p>
          <span className="text-ink">۴. حریم خصوصی:</span> اطلاعات شما تنها برای پردازش سفارش و
          ارتباط با شما استفاده می‌شود و در اختیار اشخاص ثالث قرار نمی‌گیرد.
        </p>
        <p>
          <span className="text-ink">۵. پشتیبانی:</span> برای هر پرسش یا اعتراض، از طریق صفحه تماس
          با ما با تیم میلانوشاپ در ارتباط باشید.
        </p>
      </div>
    </PageShell>
  )
}
