import type { CategoryId } from './categories';

import fruitBowlImg from '../assets/images/product_crystal_fruit_bowl_1798354687645.jpg';
import candyDishImg from '../assets/images/product_crystal_candy_dish_1798354688142.jpg';
import teaGlassSetImg from '../assets/images/product_tea_glass_set_1798354689203.jpg';
import pitcherSetImg from '../assets/images/product_crystal_pitcher_set_1798354689638.jpg';
import vaseDecorImg from '../assets/images/product_crystal_vase_decor_1798354689376.jpg';
import servingPlatterSvg from '../assets/images/product_serving_platter.svg';
import glassBottlesSvg from '../assets/images/product_glass_bottles.svg';
import nutBowlSetSvg from '../assets/images/product_nut_bowl_set.svg';
import dowrySetSvg from '../assets/images/product_dowry_crystal_set.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  patternName: string;
  pieceCount: number;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'crystal-fruit-bowl-diamond',
    title: 'میوه‌خوری پایه‌دار بلور تراش الماسی (نمونه)',
    englishModel: 'Diamond Footed Bowl',
    brandName: 'Bohemia',
    categoryId: 'fruit-nut',
    categoryLabel: 'میوه‌خوری و آجیل‌خوری',
    patternName: 'الماسی کلاسیک',
    pieceCount: 1,
    image: fruitBowlImg,
    gallery: [fruitBowlImg, nutBowlSetSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'میوه‌خوری پایه‌دار شفاف با تراش هندسی الماسی، مناسب میز پذیرایی و چیدمان جهیزیه.',
    fullDescription:
      'این محصول نمونه برای نمایش جزئیات ظروف پذیرایی پایه‌دار در فروشگاه نمایندگی بلور و شیشه اصفهان تعریف شده است. طراحی دهانه پهن و پایه خوش‌تراش، جلوه شفاف و ماندگاری به میز پذیرایی می‌بخشد. اطلاعات فنی، قیمت و موجودی درج‌شده نمایشی هستند.',
    variants: [
      {
        id: 'fb-clear-30',
        label: 'شفاف بلوری · قطر ۳۰ سانتی‌متر',
        colorName: 'شفاف بلوری',
        colorHex: '#d8e6ef',
        optionGroupLabel: 'اندازه و پرداخت لبه',
        optionValue: 'قطر ۳۰ سانتی‌متر (تک‌عددی)',
        price: 2850000,
        originalPrice: 3250000,
        stock: 9,
        image: fruitBowlImg,
      },
      {
        id: 'fb-gold-30',
        label: 'لب‌طلایی · قطر ۳۰ سانتی‌متر',
        colorName: 'لب‌طلایی',
        colorHex: '#c9a24b',
        optionGroupLabel: 'اندازه و پرداخت لبه',
        optionValue: 'قطر ۳۰ سانتی‌متر · حاشیه طلایی',
        price: 3420000,
        originalPrice: 3800000,
        stock: 4,
        image: fruitBowlImg,
      },
      {
        id: 'fb-smoked-26',
        label: 'دودی شفاف · قطر ۲۶ سانتی‌متر',
        colorName: 'دودی شفاف',
        colorHex: '#64748b',
        optionGroupLabel: 'اندازه و پرداخت لبه',
        optionValue: 'قطر ۲۶ سانتی‌متر (تک‌عددی)',
        price: 2490000,
        stock: 0,
        image: fruitBowlImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'بلور و شیشه شفاف بدون سرب (نمونه)' },
      { label: 'طرح و تراش', value: 'الماسی کلاسیک چندوجهی' },
      { label: 'تعداد پارچه', value: '۱ عدد (میوه‌خوری پایه‌دار)' },
      { label: 'ابعاد تقریبی', value: 'قطر دهانه ۳۰ سانتی‌متر · ارتفاع ۲۲ سانتی‌متر' },
      { label: 'مراقبت و شستشو', value: 'توصیه به شستشو با دست و ابر نرم' },
    ],
    faqs: [
      {
        question: 'آیا امکان شستشوی این ظرف در ماشین ظرفشویی وجود دارد؟',
        answer: 'برای حفظ شفافیت لبه‌ها و تراش‌های ظریف، در نمونه‌های لب‌طلایی شستشوی دستی توصیه می‌شود.',
      },
      {
        question: 'تفاوت رنگ شفاف و لب‌طلایی در چیست؟',
        answer: 'هر دو نسخه از یک قالب و تراش ساخته می‌شوند و تنها در پرداخت حاشیه بالایی و قیمت تفاوت دارند.',
      },
    ],
  },
  {
    id: 'crystal-candy-dish-star',
    title: 'شکلات‌خوری درب‌دار بلور طرح خورشیدی (نمونه)',
    englishModel: 'Starburst Bonbonniere',
    brandName: 'RCR',
    categoryId: 'candy-pastry',
    categoryLabel: 'شکلات‌خوری و شیرینی‌خوری',
    patternName: 'خورشیدی',
    pieceCount: 2,
    image: candyDishImg,
    gallery: [candyDishImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'بونبونیر و شکلات‌خوری درب‌دار با دستگیره تراش‌خورده و انعکاس نور چشم‌نواز.',
    fullDescription:
      'شکلات‌خوری درب‌دار طرح خورشیدی با بدنه ضخیم و درب هم‌تراش، گزینه‌ای شکیل برای سرو شکلات، نقل و شیرینی خشک روی میز جلو مبلی است. تمامی مشخصات و قیمت‌ها جهت پیش‌نمایش درج شده‌اند.',
    variants: [
      {
        id: 'cd-clear-m',
        label: 'شفاف · سایز متوسط',
        colorName: 'شفاف',
        colorHex: '#dbe9f2',
        optionGroupLabel: 'اندازه',
        optionValue: 'متوسط · قطر ۱۵ سانتی‌متر',
        price: 1680000,
        originalPrice: 1950000,
        stock: 14,
        image: candyDishImg,
      },
      {
        id: 'cd-clear-l',
        label: 'شفاف · سایز بزرگ',
        colorName: 'شفاف',
        colorHex: '#b9d4e3',
        optionGroupLabel: 'اندازه',
        optionValue: 'بزرگ · قطر ۱۹ سانتی‌متر',
        price: 2150000,
        stock: 6,
        image: candyDishImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'بلور شفاف با جداره ضخیم (نمونه)' },
      { label: 'طرح و تراش', value: 'خورشیدی (Starburst)' },
      { label: 'تعداد پارچه', value: '۲ پارچه (ظرف + درب تراش‌دار)' },
      { label: 'کاربرد پیشنهادی', value: 'شکلات‌خوری، قندان مجلسی، شیرینی خشک' },
    ],
    faqs: [
      {
        question: 'آیا درب ظرف کاملاً روی لبه چفت می‌شود؟',
        answer: 'در این طرح نمونه، لبه درب دارای نشیمن‌گاه دقیق روی بدنه است تا از لغزش جلوگیری شود.',
      },
    ],
  },
  {
    id: 'persian-tea-glass-set',
    title: 'ست استکان کمرباریک، نعلبکی و لیوان بلوری ۱۲ پارچه (نمونه)',
    englishModel: 'Estekan & Highball Set',
    brandName: 'Kaveh',
    categoryId: 'glasses-tea',
    categoryLabel: 'لیوان و استکان',
    patternName: 'خورشیدی',
    pieceCount: 12,
    image: teaGlassSetImg,
    gallery: [teaGlassSetImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'ترکیب هماهنگ استکان چای کمرباریک و نعلبکی با لیوان بلند تراش خورشیدی برای پذیرایی روزمره و مهمانی.',
    fullDescription:
      'یک سرویس ۱۲ پارچه شامل ۶ عدد استکان و ۶ عدد نعلبکی یا پکیج ۱۸ پارچه با لیوان بلند هم‌طرح، متناسب با سلیقه خانوار ایرانی و چیدمان میز چای. مشخصات و قیمت این صفحه نمایشی است.',
    variants: [
      {
        id: 'tg-12-clear',
        label: '۱۲ پارچه · استکان و نعلبکی شفاف',
        colorName: 'شفاف',
        colorHex: '#dbe9f2',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '۱۲ پارچه (۶ استکان + ۶ نعلبکی)',
        price: 1290000,
        originalPrice: 1490000,
        stock: 18,
        image: teaGlassSetImg,
      },
      {
        id: 'tg-18-clear',
        label: '۱۸ پارچه · به‌همراه ۶ لیوان هم‌طرح',
        colorName: 'شفاف',
        colorHex: '#b8d1e0',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '۱۸ پارچه (+ ۶ لیوان شربت‌خوری)',
        price: 2180000,
        stock: 7,
        image: teaGlassSetImg,
      },
    ],
    specs: [
      { label: 'جنس', value: 'شیشه شفاف مقاوم به شوک دمای چای (نمونه)' },
      { label: 'طرح و تراش', value: 'خورشیدی عمودی' },
      { label: 'تعداد پارچه', value: '۱۲ یا ۱۸ پارچه' },
      { label: 'شستشو', value: 'مناسب شستشو در ماشین ظرفشویی (دمای ملایم)' },
    ],
    faqs: [
      {
        question: 'آیا لیوان‌های هم‌طرح به‌صورت جداگانه هم قابل انتخاب هستند؟',
        answer: 'در بخش انتخاب تنوع همین صفحه می‌توانید نسخه ۱۲ پارچه یا مجموعه ۱۸ پارچه همراه لیوان را انتخاب کنید.',
      },
    ],
  },
  {
    id: 'crystal-pitcher-tumblers-7pc',
    title: 'سرویس پارچ و لیوان بلور ۷ پارچه طرح لوزی (نمونه)',
    englishModel: 'Carafe & Tumblers 7pc',
    brandName: 'Pasabahce',
    categoryId: 'pitchers-bottles',
    categoryLabel: 'پارچ و بطری شیشه‌ای',
    patternName: 'الماسی کلاسیک',
    pieceCount: 7,
    image: pitcherSetImg,
    gallery: [pitcherSetImg, glassBottlesSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'پارچ دسته‌دار ۱.۲ لیتری با ۶ عدد لیوان کوتاه پایه‌ضخیم و تراش هندسی لوزی.',
    fullDescription:
      'سرویس پارچ و لیوان ۷ پارچه برای سرو آب، شربت و نوشیدنی‌های خنک روی میز غذاخوری و پذیرایی طراحی شده است. دسته ارگونومیک و لبه ریختن دقیق از ویژگی‌های شاخص این مدل نمایشی است.',
    variants: [
      {
        id: 'ps-7-clear',
        label: 'شفاف بلوری · ۷ پارچه',
        colorName: 'شفاف بلوری',
        colorHex: '#d8e6ef',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '۷ پارچه (۱ پارچ + ۶ لیوان)',
        price: 1980000,
        originalPrice: 2350000,
        stock: 11,
        image: pitcherSetImg,
      },
      {
        id: 'ps-13-clear',
        label: 'شفاف بلوری · ۱۳ پارچه (مهمانی)',
        colorName: 'شفاف بلوری',
        colorHex: '#a9c7d8',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '۱۳ پارچه (۱ پارچ + ۱۲ لیوان)',
        price: 3150000,
        stock: 5,
        image: pitcherSetImg,
      },
    ],
    specs: [
      { label: 'حجم پارچ', value: '۱.۲ لیتر' },
      { label: 'حجم هر لیوان', value: '۲۸۰ میلی‌لیتر' },
      { label: 'طرح و تراش', value: 'الماسی کلاسیک (لوزی و شیاردار)' },
      { label: 'تعداد پارچه', value: '۷ پارچه (یا ۱۳ پارچه در نسخه مهمانی)' },
    ],
    faqs: [
      {
        question: 'آیا این پارچ برای نوشیدنی‌های سرد و یخ‌دار مناسب است؟',
        answer: 'بله، ضخامت جداره در این مدل نمونه برای سرو آب و شربت خنک طراحی شده است.',
      },
    ],
  },
  {
    id: 'crystal-decorative-vase',
    title: 'گلدان دکوری بلور بلند طرح منشور (نمونه)',
    englishModel: 'Prism Tall Vase',
    brandName: 'Nachtmann',
    categoryId: 'decorative',
    categoryLabel: 'ظروف دکوری',
    patternName: 'منشوری مدرن',
    pieceCount: 1,
    image: vaseDecorImg,
    gallery: [vaseDecorImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'گلدان ایستاده شفاف با برش‌های عمودی و منشوری مدرن، مناسب گل‌های شاخه‌بلند و میز کنسول.',
    fullDescription:
      'گلدان دکوری طرح منشور با انکسار طبیعی نور در کنار پنجره یا روی میز کنسول جلوه‌ای آرام و لوکس به فضا می‌دهد. اطلاعات محصول جهت پیش‌نمایش ارائه شده است.',
    variants: [
      {
        id: 'vs-28-clear',
        label: 'شفاف · ارتفاع ۲۸ سانتی‌متر',
        colorName: 'شفاف',
        colorHex: '#d5e6ef',
        optionGroupLabel: 'ارتفاع گلدان',
        optionValue: 'ارتفاع ۲۸ سانتی‌متر',
        price: 2240000,
        originalPrice: 2600000,
        stock: 8,
        image: vaseDecorImg,
      },
      {
        id: 'vs-34-teal',
        label: 'آبی‌یخی ملایم · ارتفاع ۳۴ سانتی‌متر',
        colorName: 'آبی‌یخی ملایم',
        colorHex: '#89b4c4',
        optionGroupLabel: 'ارتفاع گلدان',
        optionValue: 'ارتفاع ۳۴ سانتی‌متر',
        price: 2890000,
        stock: 3,
        image: vaseDecorImg,
      },
    ],
    specs: [
      { label: 'نوع ظرف', value: 'گلدان دکوری رومیزی و کنسول' },
      { label: 'طرح و تراش', value: 'منشوری مدرن' },
      { label: 'تعداد پارچه', value: '۱ عدد' },
      { label: 'ارتفاع', value: '۲۸ یا ۳۴ سانتی‌متر' },
    ],
    faqs: [],
  },
  {
    id: 'crystal-dowry-set-18pc',
    title: 'سرویس کامل جهیزیه و پذیرایی بلور ۱۸ پارچه (نمونه)',
    englishModel: 'Bridal Crystal Suite 18pc',
    brandName: 'Bohemia',
    categoryId: 'dowry-sets',
    categoryLabel: 'سرویس‌های جهیزیه',
    patternName: 'الماسی کلاسیک',
    pieceCount: 18,
    image: dowrySetSvg,
    gallery: [dowrySetSvg, fruitBowlImg, pitcherSetImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 6,
    shortDescription:
      'مجموعه یکدست شامل میوه‌خوری، شیرینی‌خوری، آجیل‌خوری، شکلات‌خوری، پارچ، گلدان و پیاله‌ها.',
    fullDescription:
      'سرویس ۱۸ پارچه نمایشی برای خریداران جهیزیه طراحی شده تا تمام ظروف اصلی میز پذیرایی با یک طرح و شفافیت یکدست چیده شوند. فهرست اقلام و قیمت درج‌شده نمونه هستند.',
    variants: [
      {
        id: 'dw-18-clear',
        label: 'شفاف یکدست · ۱۸ پارچه',
        colorName: 'شفاف یکدست',
        colorHex: '#dbe9f2',
        optionGroupLabel: 'تعداد پارچه سرویس',
        optionValue: '۱۸ پارچه (ست پذیرایی)',
        price: 11900000,
        originalPrice: 13400000,
        stock: 3,
        image: dowrySetSvg,
      },
      {
        id: 'dw-24-gold',
        label: 'حاشیه طلایی · ۲۴ پارچه',
        colorName: 'حاشیه طلایی',
        colorHex: '#c9a24b',
        optionGroupLabel: 'تعداد پارچه سرویس',
        optionValue: '۲۴ پارچه (کامل + پیش‌دستی)',
        price: 16200000,
        stock: 2,
        image: dowrySetSvg,
      },
    ],
    specs: [
      { label: 'طرح و تراش', value: 'الماسی کلاسیک هماهنگ' },
      { label: 'تعداد پارچه', value: '۱۸ پارچه (یا ۲۴ پارچه کامل)' },
      { label: 'اقلام شاخص', value: 'میوه‌خوری، آجیل‌خوری، شکلات‌خوری، پارچ، گلدان و لیوان/پیاله' },
      { label: 'بسته‌بندی', value: 'جعبه‌های تفکیک‌شده ویژه حمل مطمئن (نمونه)' },
    ],
    faqs: [
      {
        question: 'آیا اقلام این سرویس جهیزیه به‌صورت تک هم موجود است؟',
        answer: 'در پیش‌نمایش فروشگاه می‌توانید میوه‌خوری، شکلات‌خوری، گلدان و سرویس پارچ و لیوان را به‌صورت مجزا نیز بررسی کنید.',
      },
    ],
  },
  {
    id: 'crystal-pastry-dome-platter',
    title: 'شیرینی‌خوری پایه‌دار و دیس گنبددار بلوری (نمونه)',
    englishModel: 'Dome Cake Pedestal',
    brandName: 'Luminarc',
    categoryId: 'serving-sets',
    categoryLabel: 'سرویس‌های پذیرایی',
    patternName: 'شیاردار کلاسیک',
    pieceCount: 2,
    image: servingPlatterSvg,
    gallery: [servingPlatterSvg],
    hasVariants: false,
    bestSellerRank: 7,
    shortDescription:
      'دیس پایه‌دار کیک و شیرینی همراه با درپوش گنبدی شفاف برای تازه نگه‌داشتن دسرها.',
    fullDescription:
      'درپوش گنبدی با دستگیره خوش‌دست از خشک شدن کیک و شیرینی جلوگیری می‌کند و در عین حال جلوه شفافی روی میز مهمانی می‌سازد.',
    variants: [
      {
        id: 'sp-std',
        label: 'شفاف · قطر ۳۲ سانتی‌متر',
        colorName: 'شفاف',
        colorHex: '#d8e6ef',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '۲ پارچه (پایه + گنبد)',
        price: 2350000,
        originalPrice: 2650000,
        stock: 10,
        image: servingPlatterSvg,
      },
    ],
    specs: [
      { label: 'قطر صفحه', value: '۳۲ سانتی‌متر' },
      { label: 'تعداد پارچه', value: '۲ پارچه (دیس پایه‌دار + درب گنبدی)' },
      { label: 'طرح', value: 'شیاردار کلاسیک' },
    ],
    faqs: [],
  },
  {
    id: 'crystal-nut-bowl-set-7pc',
    title: 'سرویس آجیل‌خوری و پیاله بلوری روی سینی (نمونه)',
    englishModel: 'Nut Bowl Serving Set',
    brandName: 'Bohemia',
    categoryId: 'serving-sets',
    categoryLabel: 'سرویس‌های پذیرایی',
    patternName: 'شیاردار کلاسیک',
    pieceCount: 7,
    image: nutBowlSetSvg,
    gallery: [nutBowlSetSvg, fruitBowlImg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'کاسه بزرگ آجیل‌خوری به‌همراه ۶ پیاله یکدست روی سینی شیشه‌ای پذیرایی.',
    fullDescription:
      'ست ۷ پارچه آجیل‌خوری مناسب پذیرایی شب‌های نشینی، عید و دورهمی‌های خانوادگی است و به‌راحتی با سایر ظروف بلور ست می‌شود.',
    variants: [
      {
        id: 'nb-7-clear',
        label: 'شفاف · ۷ پارچه',
        colorName: 'شفاف',
        colorHex: '#d4e5ef',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '۷ پارچه (۱ کاسه بزرگ + ۶ پیاله)',
        price: 2680000,
        stock: 6,
        image: nutBowlSetSvg,
      },
    ],
    specs: [
      { label: 'تعداد پارچه', value: '۷ پارچه (همراه سینی نمایشی)' },
      { label: 'طرح', value: 'شیاردار کلاسیک' },
      { label: 'کاربرد', value: 'آجیل، تنقلات، دسر و پذیرایی مهمان' },
    ],
    faqs: [],
  },
  {
    id: 'glass-bottles-decanter-duo',
    title: 'ست ۲ عددی بطری و تنگ شیشه‌ای درب‌دار (نمونه)',
    englishModel: 'Glass Decanter Duo',
    brandName: 'Pasabahce',
    categoryId: 'crystal-glass',
    categoryLabel: 'ظروف بلوری و شیشه‌ای',
    patternName: 'منشوری مدرن',
    pieceCount: 2,
    image: glassBottlesSvg,
    gallery: [glassBottlesSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'دو تنگ و بطری شیشه‌ای با درپوش سنگین تراش‌خورده مناسب میز غذاخوری و سرو شربت.',
    fullDescription:
      'مجموعه کاربردی ظروف شیشه‌ای برای نگهداری و سرو نوشیدنی، شربت یا تزیین آشپزخانه و ویترین منزل با طراحی شفاف و مدرن.',
    variants: [
      {
        id: 'gb-duo-std',
        label: 'شفاف · ست ۲ عددی',
        colorName: 'شفاف',
        colorHex: '#cbe0ec',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '۲ عدد (بلند + چهارگوش)',
        price: 1540000,
        stock: 15,
        image: glassBottlesSvg,
      },
    ],
    specs: [
      { label: 'جنس', value: 'شیشه شفاف ضخیم با درپوش شیشه‌ای' },
      { label: 'تعداد پارچه', value: '۲ عدد (۴ قطعه با درب)' },
      { label: 'طرح', value: 'منشوری مدرن' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}

export const ALL_BRAND_NAMES = Array.from(new Set(PRODUCTS.map((p) => p.brandName)));
export const ALL_PATTERN_NAMES = Array.from(new Set(PRODUCTS.map((p) => p.patternName)));
export const PIECE_COUNT_GROUPS: { id: string; label: string; match: (n: number) => boolean }[] = [
  { id: 'all', label: 'همه', match: () => true },
  { id: '1-2', label: '۱ تا ۲ پارچه', match: (n) => n <= 2 },
  { id: '6-12', label: '۶ تا ۱۲ پارچه', match: (n) => n >= 6 && n <= 12 },
  { id: '13+', label: '۱۳ پارچه به بالا', match: (n) => n >= 13 },
];
