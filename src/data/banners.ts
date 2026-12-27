import type { CategoryId } from './categories';

import heroCrystalImg from '../assets/images/hero_crystal_tableware_1798354687606.jpg';
import fruitBowlImg from '../assets/images/product_crystal_fruit_bowl_1798354687645.jpg';
import candyDishImg from '../assets/images/product_crystal_candy_dish_1798354688142.jpg';
import teaGlassSetImg from '../assets/images/product_tea_glass_set_1798354689203.jpg';
import pitcherSetImg from '../assets/images/product_crystal_pitcher_set_1798354689638.jpg';
import vaseDecorImg from '../assets/images/product_crystal_vase_decor_1798354689376.jpg';
import dowrySetSvg from '../assets/images/product_dowry_crystal_set.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-heritage',
    eyebrow: 'نمایندگی بلور و شیشه اصفهان',
    title: 'شفافیت اصیل، شکوه پذیرایی',
    subtitle:
      'گزیده‌ای از ظروف بلوری و شیشه‌ای، سرویس‌های پذیرایی و جهیزیه با تراش‌های ظریف و درخشش ماندگار',
    ctaLabel: 'مشاهده محصولات',
    targetCategory: 'serving-sets',
    image: heroCrystalImg,
    gradientBg: 'from-[#181d31] via-[#232842] to-[#1f4e5f]',
  },
  {
    id: 'slide-dowry',
    eyebrow: 'انتخابی ماندگار برای خانه نو',
    title: 'سرویس‌های جهیزیه و پذیرایی',
    subtitle:
      'ست‌های هماهنگ ۱۸ و ۲۴ پارچه شامل میوه‌خوری، شکلات‌خوری، پارچ، گلدان و پیاله‌های تراش‌دار',
    ctaLabel: 'بررسی سرویس جهیزیه',
    targetProductId: 'crystal-dowry-set-18pc',
    image: heroCrystalImg,
    gradientBg: 'from-[#1e233b] via-[#232842] to-[#3c2432]',
  },
  {
    id: 'slide-glasses',
    eyebrow: 'کاربرد روزمره و مهمانی',
    title: 'پارچ، لیوان و استکان‌های بلوری',
    subtitle:
      'تنوع طرح‌های کلاسیک و مدرن برای میز چای، نوشیدنی خنک و چیدمان آشپزخانه در اصفهان',
    ctaLabel: 'مشاهده لیوان و پارچ',
    targetCategory: 'pitchers-bottles',
    image: pitcherSetImg,
    gradientBg: 'from-[#152536] via-[#1f7a8c] to-[#232842]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-fruit',
    tag: 'میوه و آجیل',
    title: 'میوه‌خوری پایه‌دار',
    subtitle: 'تراش الماسی کلاسیک',
    categoryId: 'fruit-nut',
    image: fruitBowlImg,
    surfaceGradient: 'from-[#232842] via-[#2d3354] to-[#1f5c6e]',
  },
  {
    id: 'quad-candy',
    tag: 'شکلات و شیرینی',
    title: 'شکلات‌خوری درب‌دار',
    subtitle: 'جلوه درخشان میز پذیرایی',
    categoryId: 'candy-pastry',
    image: candyDishImg,
    surfaceGradient: 'from-[#2d253b] via-[#232842] to-[#5a2933]',
  },
  {
    id: 'quad-tea',
    tag: 'میز چای و شربت',
    title: 'لیوان و استکان بلور',
    subtitle: 'ست‌های ۱۲ و ۱۸ پارچه',
    categoryId: 'glasses-tea',
    image: teaGlassSetImg,
    surfaceGradient: 'from-[#1b3142] via-[#234b5e] to-[#232842]',
  },
  {
    id: 'quad-decor',
    tag: 'دکوراسیون منزل',
    title: 'گلدان و ظروف دکوری',
    subtitle: 'فرم‌های منشوری شفاف',
    categoryId: 'decorative',
    image: vaseDecorImg,
    surfaceGradient: 'from-[#232842] via-[#27384e] to-[#1f7a8c]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'b-bohemia', name: 'Bohemia', subtitle: 'بلور و کریستال کلاسیک' },
  { id: 'b-pasabahce', name: 'Pasabahce', subtitle: 'لیوان، پارچ و ظروف میز' },
  { id: 'b-rcr', name: 'RCR', subtitle: 'ظروف پذیرایی تراش‌دار' },
  { id: 'b-luminarc', name: 'Luminarc', subtitle: 'سرویس‌های روزمره و پذیرایی' },
  { id: 'b-kaveh', name: 'Kaveh', subtitle: 'بلور و شیشه ایرانی' },
  { id: 'b-nachtmann', name: 'Nachtmann', subtitle: 'گلدان و ظروف دکوری' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'b-bormioli', name: 'Luigi Bormioli', subtitle: 'گیلاس و تنگ‌های شفاف' },
  { id: 'b-zwiesel', name: 'Schott Zwiesel', subtitle: 'ظروف میز غذاخوری' },
  { id: 'b-walther', name: 'Walther Glas', subtitle: 'میوه‌خوری و شکلات‌خوری' },
  { id: 'b-norya', name: 'Norya', subtitle: 'ظروف بلوری خانه' },
  { id: 'b-spiegelau', name: 'Spiegelau', subtitle: 'لیوان‌های تخصصی نوشیدنی' },
  { id: 'b-iittala', name: 'Iittala', subtitle: 'طراحی مینیمال شیشه' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-dowry',
    title: 'سرویس‌های جهیزیه و پذیرایی',
    subtitle: 'ست‌های یکدست و هماهنگ از ۱۸ تا ۲۴ پارچه',
    categoryId: 'dowry-sets',
    image: dowrySetSvg,
  },
  {
    id: 'spot-pitcher',
    title: 'پارچ، بطری و لیوان بلور',
    subtitle: 'شفافیت بالا برای میز غذاخوری و مهمانی',
    categoryId: 'pitchers-bottles',
    image: pitcherSetImg,
  },
];
