const C = {
  beige: { name: 'بژ', hex: '#D5C0A6' },
  cream: { name: 'کرم', hex: '#EFE6D8' },
  sand: { name: 'شنی', hex: '#CBB79B' },
  camel: { name: 'شتری', hex: '#B08D63' },
  grey: { name: 'طوسی', hex: '#6E6A66' },
  charcoal: { name: 'زغالی', hex: '#3A3A3A' },
  black: { name: 'مشکی', hex: '#171717' },
  white: { name: 'سفید', hex: '#F2EEE8' },
  brown: { name: 'قهوه‌ای', hex: '#6B4A32' }
}

export const COLOR_MAP = C

const APPAREL = ['S', 'M', 'L', 'XL']

/** دسته‌بندی‌های اصلی فروشگاه */
export const CATEGORIES = [
  { id: 'new', name: 'جدیدترین‌ها', short: 'جدید', image: '/images/trench-hero.jpg', parent: null },
  { id: 'women', name: 'لباس زنانه', short: 'لباس', image: '/images/dress-black.jpg', parent: null },
  { id: 'coat', name: 'مانتو و پالتو', short: 'مانتو', image: '/images/wool-coat.jpg', parent: 'women' },
  { id: 'dress', name: 'پیراهن', short: 'پیراهن', image: '/images/dress-beige.jpg', parent: 'women' },
  { id: 'top', name: 'شومیز و تاپ', short: 'شومیز', image: '/images/silk-shirt.jpg', parent: 'women' },
  { id: 'pants', name: 'شلوار', short: 'شلوار', image: '/images/trousers.jpg', parent: 'women' },
  { id: 'skirt', name: 'دامن', short: 'دامن', image: '/images/skirt.jpg', parent: 'women' },
  { id: 'shoes', name: 'کفش', short: 'کفش', image: '/images/heels.jpg', parent: null },
  { id: 'bag', name: 'کیف', short: 'کیف', image: '/images/bag.jpg', parent: null },
  { id: 'accessory', name: 'اکسسوری', short: 'اکسسوری', image: '/images/sunglasses.jpg', parent: null }
]

export const PRODUCTS = [
  {
    id: 'trench-beige',
    name: 'ترنچ کت بژ',
    subtitle: 'برش کلاسیک بلند',
    category: 'coat',
    price: 4890000,
    oldPrice: 5990000,
    images: ['/images/trench-hero.jpg', '/images/trench-detail.jpg', '/images/trench-back.jpg'],
    colors: [C.beige, C.grey, C.black],
    sizes: APPAREL,
    featured: true,
    inStock: true,
    popularity: 98,
    rating: 4.9,
    reviews: 214,
    createdAt: '2026-11-28',
    description:
      'ترنچ کت بژ با طراحی مینیمال و برش کلاسیک، انتخابی ماندگار برای استایل روزمره و رسمی. پارچه‌ای مقاوم با بافت نرم که فرم خود را در طول روز حفظ می‌کند.',
    specs: [
      { label: 'جنس', value: '۶۵٪ پنبه، ۳۵٪ پلی‌استر' },
      { label: 'برش', value: 'کلاسیک با کمربند' },
      { label: 'فصل', value: 'پاییز و زمستان' },
      { label: 'شستشو', value: 'خشک‌شویی' },
      { label: 'کشور تولید', value: 'ترکیه' }
    ]
  },
  {
    id: 'coat-wool',
    name: 'پالتو پشمی کلاسیک',
    subtitle: 'جنس پشم مرینوس',
    category: 'coat',
    price: 6450000,
    oldPrice: 7900000,
    images: ['/images/wool-coat.jpg'],
    colors: [C.camel, C.charcoal],
    sizes: APPAREL,
    inStock: true,
    popularity: 92,
    rating: 4.8,
    reviews: 168,
    createdAt: '2026-11-20',
    description:
      'پالتو پشمی با یقه انگلیسی و برش راسته؛ گرمای پشم مرینوس با ظرافت دوخت ایتالیایی. همراه بی‌نقص روزهای سرد شهری.',
    specs: [
      { label: 'جنس', value: '۸۰٪ پشم مرینوس، ۲۰٪ کتان' },
      { label: 'آستر', value: 'ویسکوز' },
      { label: 'فصل', value: 'زمستان' },
      { label: 'شستشو', value: 'خشک‌شویی' }
    ]
  },
  {
    id: 'blazer-oversize',
    name: 'بلیزر اورسایز',
    subtitle: 'شانه افتاده',
    category: 'coat',
    price: 3290000,
    oldPrice: null,
    images: ['/images/blazer.jpg'],
    colors: [C.cream, C.black],
    sizes: ['S', 'M', 'L'],
    inStock: true,
    popularity: 88,
    rating: 4.7,
    reviews: 96,
    createdAt: '2026-12-04',
    description:
      'بلیزر اورسایز با شانه افتاده و دو جیب دوخته‌شده؛ ترکیبی از رسمیت و راحتی برای استایل‌های روزمره.',
    specs: [
      { label: 'جنس', value: '۹۰٪ پلی‌استر، ۱۰٪ ویسکوز' },
      { label: 'برش', value: 'اورسایز' },
      { label: 'فصل', value: 'چهارفصل' }
    ]
  },
  {
    id: 'sweater-knit',
    name: 'پلیور بافت مینیمال',
    subtitle: 'بافت درشت‌دانه',
    category: 'top',
    price: 1890000,
    oldPrice: 2400000,
    images: ['/images/knit.jpg'],
    colors: [C.cream, C.sand, C.charcoal],
    sizes: ['S', 'M', 'L'],
    inStock: true,
    popularity: 85,
    rating: 4.6,
    reviews: 132,
    createdAt: '2026-11-14',
    description:
      'پلیور بافت با یقه گرد و آستین بلند؛ لطافت پشم و کشسانی ملایم برای استفاده‌ی روزانه در تمام طول فصل.',
    specs: [
      { label: 'جنس', value: '۷۰٪ پشم، ۳۰٪ اکریلیک' },
      { label: 'یقه', value: 'گرد' },
      { label: 'فصل', value: 'پاییز و زمستان' }
    ]
  },
  {
    id: 'skirt-pleated',
    name: 'دامن پلیسه میدی',
    subtitle: 'حرکت نرم پارچه',
    category: 'skirt',
    price: 1690000,
    oldPrice: null,
    images: ['/images/skirt.jpg'],
    colors: [C.sand, C.black],
    sizes: ['S', 'M', 'L'],
    inStock: true,
    popularity: 80,
    rating: 4.5,
    reviews: 74,
    createdAt: '2026-11-08',
    description:
      'دامن پلیسه‌ی میدی با کمر کشی پنهان؛ پارچه‌ای سبک که با هر حرکت فرم پلیسه‌ها را زیباتر نشان می‌دهد.',
    specs: [
      { label: 'جنس', value: 'ساتن مات' },
      { label: 'طول', value: 'میدی' },
      { label: 'فصل', value: 'چهارفصل' }
    ]
  },
  {
    id: 'shirt-silk',
    name: 'شومیز ابریشمی',
    subtitle: 'درخشش ملایم',
    category: 'top',
    price: 2150000,
    oldPrice: null,
    images: ['/images/silk-shirt.jpg'],
    colors: [C.white, C.sand],
    sizes: APPAREL,
    inStock: true,
    popularity: 76,
    rating: 4.7,
    reviews: 58,
    createdAt: '2026-12-01',
    description:
      'شومیز ابریشمی با یقه‌ی کلاسیک و دکمه‌های مرواریدی؛ درخششی ملایم که استایل را بی‌صدا ارتقا می‌دهد.',
    specs: [
      { label: 'جنس', value: 'ابریشم مصنوعی' },
      { label: 'یقه', value: 'کلاسیک' },
      { label: 'فصل', value: 'چهارفصل' }
    ]
  },
  {
    id: 'pants-wide',
    name: 'شلوار پارچه‌ای فاق بلند',
    subtitle: 'برش راسته‌ی بلند',
    category: 'pants',
    price: 1950000,
    oldPrice: 2350000,
    images: ['/images/trousers.jpg'],
    colors: [C.beige, C.black],
    sizes: APPAREL,
    inStock: true,
    popularity: 78,
    rating: 4.6,
    reviews: 88,
    createdAt: '2026-11-25',
    description:
      'شلوار پارچه‌ای با فاق بلند و پاچه‌ی گشاد؛ کشیده‌ترین خط ممکن برای قد و ترکیبی بی‌نقص با بلیزر.',
    specs: [
      { label: 'جنس', value: '۶۵٪ پلی‌استر، ۳۵٪ ویسکوز' },
      { label: 'فاق', value: 'بلند' },
      { label: 'فصل', value: 'چهارفصل' }
    ]
  },
  {
    id: 'dress-black',
    name: 'پیراهن مجلسی مشکی',
    subtitle: 'مینیمال و ماندگار',
    category: 'dress',
    price: 4290000,
    oldPrice: null,
    images: ['/images/dress-black.jpg'],
    colors: [C.black],
    sizes: ['S', 'M', 'L'],
    inStock: true,
    popularity: 90,
    rating: 4.9,
    reviews: 142,
    createdAt: '2026-12-10',
    description:
      'پیراهن مجلسی مشکی با برش ساده و پارچه‌ی سنگین؛ انتخابی بی‌زمان برای شب‌های مهم.',
    specs: [
      { label: 'جنس', value: 'کرپ سنگین' },
      { label: 'طول', value: 'میدی' },
      { label: 'فصل', value: 'چهارفصل' }
    ]
  },
  {
    id: 'puffer-charcoal',
    name: 'پافر بلند زغالی',
    subtitle: 'گرمای سبک',
    category: 'coat',
    price: 5690000,
    oldPrice: 6890000,
    images: ['/images/puffer.jpg'],
    colors: [C.charcoal, C.camel],
    sizes: APPAREL,
    inStock: true,
    popularity: 74,
    rating: 4.4,
    reviews: 61,
    createdAt: '2026-11-02',
    description:
      'پافر بلند با پرکننده‌ی سبک و کلاه جداشدنی؛ گرمای کامل بدون افزودن حجم اضافه.',
    specs: [
      { label: 'جنس', value: 'نخ پلی‌استر ضدآب' },
      { label: 'پرکننده', value: 'الیاف میکرو' },
      { label: 'فصل', value: 'زمستان' }
    ]
  },
  {
    id: 'cardigan-camel',
    name: 'کاردیگان بافت شتری',
    subtitle: 'بافت نرم روزمره',
    category: 'top',
    price: 2290000,
    oldPrice: null,
    images: ['/images/cardigan.jpg'],
    colors: [C.camel, C.cream],
    sizes: ['S', 'M', 'L'],
    inStock: true,
    popularity: 70,
    rating: 4.5,
    reviews: 47,
    createdAt: '2026-11-17',
    description:
      'کاردیگان بافت با دکمه‌های صدفی و جیب‌های ریز؛ لایه‌ی میانی کامل برای روزهای خنک.',
    specs: [
      { label: 'جنس', value: '۶۰٪ پشم، ۴۰٪ نایلون' },
      { label: 'برش', value: 'راسته' },
      { label: 'فصل', value: 'پاییز' }
    ]
  },
  {
    id: 'manto-minimal',
    name: 'مانتو مینیمال کرم',
    subtitle: 'طراحی ایرانی',
    category: 'coat',
    price: 3490000,
    oldPrice: null,
    images: ['/images/manto.jpg'],
    colors: [C.cream, C.grey],
    sizes: APPAREL,
    inStock: true,
    popularity: 82,
    rating: 4.7,
    reviews: 103,
    createdAt: '2026-12-07',
    description:
      'مانتو مینیمال با برش راسته و آستین بلند؛ طراحی شده برای پوشش کامل با ظرافتی که به استایل روزمره هویت می‌دهد.',
    specs: [
      { label: 'جنس', value: 'کرپ مازراتی' },
      { label: 'قد', value: '۱۲۵ سانتی‌متر' },
      { label: 'فصل', value: 'چهارفصل' }
    ]
  },
  {
    id: 'dress-midi-beige',
    name: 'پیراهن میدی بژ',
    subtitle: 'برش اریب',
    category: 'dress',
    price: 3150000,
    oldPrice: 3950000,
    images: ['/images/dress-beige.jpg'],
    colors: [C.beige, C.cream],
    sizes: ['S', 'M', 'L'],
    inStock: true,
    popularity: 68,
    rating: 4.6,
    reviews: 52,
    createdAt: '2026-11-11',
    description:
      'پیراهن میدی با برش اریب و پارچه‌ی روان؛ ساده، زنانه و همیشه به‌روز.',
    specs: [
      { label: 'جنس', value: 'ساتن مات' },
      { label: 'طول', value: 'میدی' },
      { label: 'فصل', value: 'بهار و تابستان' }
    ]
  },
  {
    id: 'bag-leather',
    name: 'کیف چرم دسته‌دار',
    subtitle: 'چرم طبیعی',
    category: 'bag',
    price: 4590000,
    oldPrice: null,
    images: ['/images/bag.jpg'],
    colors: [C.camel, C.black],
    sizes: ['تک‌سایز'],
    inStock: true,
    popularity: 86,
    rating: 4.8,
    reviews: 119,
    createdAt: '2026-12-12',
    description:
      'کیف چرم طبیعی با دسته‌ی ثابت و بند بلند جداشدنی؛ ساختاری سبک با فضای داخلی مرتب.',
    specs: [
      { label: 'جنس', value: 'چرم گاوی طبیعی' },
      { label: 'ابعاد', value: '۲۸ × ۲۰ × ۱۰ سانتی‌متر' },
      { label: 'کشور تولید', value: 'ترکیه' }
    ]
  },
  {
    id: 'heels-beige',
    name: 'کفش پاشنه‌بلند بژ',
    subtitle: 'پاشنه‌ی ۷ سانتی',
    category: 'shoes',
    price: 3690000,
    oldPrice: null,
    images: ['/images/heels.jpg'],
    colors: [C.beige, C.black],
    sizes: ['۳۶', '۳۷', '۳۸', '۳۹'],
    inStock: true,
    popularity: 72,
    rating: 4.5,
    reviews: 63,
    createdAt: '2026-11-22',
    description:
      'کفش پاشنه‌بلند با رویه‌ی چرم نرم و پاشنه‌ی متعادل؛ راحتی در تمام روز با ظاهری رسمی.',
    specs: [
      { label: 'جنس', value: 'چرم طبیعی' },
      { label: 'ارتفاع پاشنه', value: '۷ سانتی‌متر' },
      { label: 'کفی', value: 'چرم با لایه‌ی نرم' }
    ]
  },
  {
    id: 'sunglasses-classic',
    name: 'عینک آفتابی کلاسیک',
    subtitle: 'فریم استات',
    category: 'accessory',
    price: 1450000,
    oldPrice: 1890000,
    images: ['/images/sunglasses.jpg'],
    colors: [C.brown, C.black],
    sizes: ['تک‌سایز'],
    inStock: true,
    popularity: 64,
    rating: 4.4,
    reviews: 39,
    createdAt: '2026-10-29',
    description:
      'عینک آفتابی با فریم استات و عدسی محافظ UV400؛ فرم کلاسیکی که به هر چهره می‌آید.',
    specs: [
      { label: 'فریم', value: 'استات ایتالیایی' },
      { label: 'عدسی', value: 'UV400' },
      { label: 'همراه', value: 'کیف و دستمال' }
    ]
  },
  {
    id: 'belt-leather',
    name: 'کمربند چرم باریک',
    subtitle: 'سگک برنجی',
    category: 'accessory',
    price: 980000,
    oldPrice: null,
    images: ['/images/belt.jpg'],
    colors: [C.brown, C.black],
    sizes: ['S', 'M', 'L'],
    inStock: false,
    popularity: 60,
    rating: 4.3,
    reviews: 27,
    createdAt: '2026-10-20',
    description:
      'کمربند چرم باریک با سگک برنجی مات؛ جزئیاتی کوچک با تأثیری بزرگ بر تناسب استایل.',
    specs: [
      { label: 'جنس', value: 'چرم طبیعی' },
      { label: 'عرض', value: '۲.۵ سانتی‌متر' },
      { label: 'سگک', value: 'برنج مات' }
    ]
  },
  {
    id: 'bag-shoulder',
    name: 'کیف دوشی مینیمال',
    subtitle: 'چرم مات',
    category: 'bag',
    price: 3290000,
    oldPrice: 3890000,
    images: ['/images/bag-2.jpg'],
    colors: [C.beige, C.cream],
    sizes: ['تک‌سایز'],
    inStock: true,
    popularity: 66,
    rating: 4.5,
    reviews: 44,
    createdAt: '2026-12-15',
    description:
      'کیف دوشی مینیمال با بند قابل تنظیم و فضای داخلی مرتب؛ سبک، کاربردی و هم‌نشین بی‌نقص استایل روزمره.',
    specs: [
      { label: 'جنس', value: 'چرم مصنوعی مات' },
      { label: 'ابعاد', value: '۲۴ × ۱۶ × ۷ سانتی‌متر' },
      { label: 'بند', value: 'قابل تنظیم و جداشدنی' }
    ]
  }
]

export const getProduct = (id) => PRODUCTS.find((p) => p.id === id) || null

export const getCategory = (id) => CATEGORIES.find((c) => c.id === id) || null

export const categoryName = (id) => getCategory(id)?.name || ''

/** محصولات یک دسته (شامل زیردسته‌ها) */
export const productsByCategory = (categoryId) => {
  if (!categoryId || categoryId === 'all') return PRODUCTS
  if (categoryId === 'new') {
    return [...PRODUCTS].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 8)
  }
  if (categoryId === 'women') {
    const ids = CATEGORIES.filter((c) => c.parent === 'women').map((c) => c.id)
    return PRODUCTS.filter((p) => ids.includes(p.category) || p.category === 'women')
  }
  return PRODUCTS.filter((p) => p.category === categoryId)
}

export const featuredProduct = PRODUCTS.find((p) => p.featured) || PRODUCTS[0]

export const recommendedProducts = ['coat-wool', 'blazer-oversize', 'sweater-knit', 'skirt-pleated', 'manto-minimal']
  .map(getProduct)
  .filter(Boolean)

export const newArrivals = [...PRODUCTS]
  .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  .slice(0, 8)

export const bestSellers = [...PRODUCTS].sort((a, b) => b.popularity - a.popularity).slice(0, 8)

export const ALL_SIZES = [...new Set(PRODUCTS.flatMap((p) => p.sizes))]
export const ALL_COLORS = Object.values(C)
