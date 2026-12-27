export type CategoryId =
  | 'all'
  | 'crystal-glass'
  | 'serving-sets'
  | 'glasses-tea'
  | 'pitchers-bottles'
  | 'candy-pastry'
  | 'fruit-nut'
  | 'decorative'
  | 'dowry-sets';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام ظروف بلوری و شیشه‌ای منتخب در فروشگاه نمایندگی بلور و شیشه اصفهان',
  },
  {
    id: 'crystal-glass',
    title: 'ظروف بلوری و شیشه‌ای',
    shortTitle: 'بلور و شیشه',
    description: 'مجموعه‌ای متنوع از ظروف شفاف، تراش‌دار و کاربردی خانه و آشپزخانه',
  },
  {
    id: 'serving-sets',
    title: 'سرویس‌های پذیرایی',
    shortTitle: 'پذیرایی',
    description: 'ست‌های هماهنگ پذیرایی برای مهمانی‌ها، عید و میزهای رسمی',
  },
  {
    id: 'glasses-tea',
    title: 'لیوان و استکان',
    shortTitle: 'لیوان و استکان',
    description: 'لیوان‌های آب و شربت، نیم‌لیوان و استکان‌های کمرباریک و نعلبکی بلوری',
  },
  {
    id: 'pitchers-bottles',
    title: 'پارچ و بطری شیشه‌ای',
    shortTitle: 'پارچ و بطری',
    description: 'پارچ‌های دسته‌دار تراش‌دار، تنگ‌های درب‌دار و بطری‌های شیشه‌ای میز',
  },
  {
    id: 'candy-pastry',
    title: 'شکلات‌خوری و شیرینی‌خوری',
    shortTitle: 'شکلات و شیرینی',
    description: 'شکلات‌خوری‌های درب‌دار، بونبونیر و شیرینی‌خوری‌های پایه‌دار و گنبددار',
  },
  {
    id: 'fruit-nut',
    title: 'میوه‌خوری و آجیل‌خوری',
    shortTitle: 'میوه و آجیل',
    description: 'میوه‌خوری پایه‌دار، کشکول و سرویس‌های آجیل‌خوری و پیاله بلور',
  },
  {
    id: 'decorative',
    title: 'ظروف دکوری',
    shortTitle: 'دکوری',
    description: 'گلدان‌های تراش‌خورده و ظروف تزیینی شفاف برای دکوراسیون منزل',
  },
  {
    id: 'dowry-sets',
    title: 'سرویس‌های جهیزیه',
    shortTitle: 'جهیزیه',
    description: 'ست‌های کامل و هماهنگ بلور و شیشه مناسب چیدمان جهیزیه عروس',
  },
];
