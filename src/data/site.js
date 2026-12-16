export const NAV_LINKS = [
  { to: '/', label: 'صفحه اصلی' },
  { to: '/shop', label: 'فروشگاه' },
  { to: '/shop?sort=newest', label: 'جدیدترین‌ها' },
  { to: '/about', label: 'درباره ما' },
  { to: '/contact', label: 'تماس با ما' },
  { to: '/size-guide', label: 'راهنمای سایز' },
  { to: '/faq', label: 'سوالات متداول' }
]

export const FOOTER_LINKS = {
  shop: [
    { to: '/', label: 'صفحه اصلی' },
    { to: '/shop', label: 'فروشگاه' },
    { to: '/about', label: 'درباره ما' },
    { to: '/contact', label: 'تماس با ما' },
    { to: '/size-guide', label: 'راهنمای خرید' },
    { to: '/terms', label: 'قوانین و مقررات' }
  ],
  services: [
    { to: '/orders', label: 'پیگیری سفارش' },
    { to: '/returns', label: 'شرایط بازگشت کالا' },
    { to: '/size-guide', label: 'راهنمای سایز' },
    { to: '/faq', label: 'سوالات متداول' }
  ]
}

export const BENEFITS = [
  {
    id: 'shipping',
    icon: 'truck',
    title: 'ارسال رایگان',
    text: 'برای سفارش‌های بالای ۲ میلیون تومان'
  },
  {
    id: 'return',
    icon: 'rotate',
    title: 'بازگشت آسان',
    text: '۷ روز ضمانت بازگشت کالا'
  },
  {
    id: 'payment',
    icon: 'shield',
    title: 'پرداخت امن',
    text: 'خرید با اطمینان و درگاه معتبر'
  },
  {
    id: 'support',
    icon: 'headset',
    title: 'پشتیبانی مشتریان',
    text: 'پاسخگویی هر روز از ۹ تا ۲۱'
  }
]

export const FREE_SHIPPING_THRESHOLD = 2000000
export const SHIPPING_COST = 89000

export const PROVINCES = [
  'تهران',
  'البرز',
  'اصفهان',
  'فارس',
  'خراسان رضوی',
  'آذربایجان شرقی',
  'آذربایجان غربی',
  'اردبیل',
  'بوشهر',
  'چهارمحال و بختیاری',
  'خراسان جنوبی',
  'خراسان شمالی',
  'خوزستان',
  'زنجان',
  'سمنان',
  'سیستان و بلوچستان',
  'قزوین',
  'قم',
  'کردستان',
  'کرمان',
  'کرمانشاه',
  'کهگیلویه و بویراحمد',
  'گلستان',
  'گیلان',
  'لرستان',
  'مازندران',
  'مرکزی',
  'هرمزگان',
  'همدان',
  'یزد',
  'ایلام'
]

export const SIZE_GUIDE = [
  { size: 'S', bust: '۸۴–۸۸', waist: '۶۴–۶۸', hip: '۹۰–۹۴' },
  { size: 'M', bust: '۸۸–۹۲', waist: '۶۸–۷۲', hip: '۹۴–۹۸' },
  { size: 'L', bust: '۹۲–۹۸', waist: '۷۲–۷۸', hip: '۹۸–۱۰۴' },
  { size: 'XL', bust: '۹۸–۱۰۴', waist: '۷۸–۸۴', hip: '۱۰۴–۱۱۰' }
]
