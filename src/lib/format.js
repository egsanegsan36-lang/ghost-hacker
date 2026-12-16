const FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹']

/** تبدیل ارقام لاتین به فارسی */
export const toFa = (value) => String(value).replace(/[0-9]/g, (d) => FA_DIGITS[Number(d)])

/** جداکننده هزارگان + ارقام فارسی */
export const formatNumber = (value) =>
  toFa(new Intl.NumberFormat('en-US').format(Math.round(Number(value) || 0)))

/** قیمت با واحد تومان */
export const formatPrice = (value) => `${formatNumber(value)} تومان`

/** درصد تخفیف */
export const discountPercent = (price, oldPrice) => {
  if (!oldPrice || oldPrice <= price) return 0
  return Math.round(((oldPrice - price) / oldPrice) * 100)
}

/** تاریخ شمسی کوتاه */
export const formatDate = (iso) => {
  try {
    return new Intl.DateTimeFormat('fa-IR', { dateStyle: 'medium' }).format(new Date(iso))
  } catch {
    return iso
  }
}

/** شماره سفارش خوانا */
export const makeOrderId = () =>
  `MS-${toFa(String(Date.now()).slice(-6))}`

/** کلاس ترکیبی ساده */
export const cx = (...classes) => classes.filter(Boolean).join(' ')
