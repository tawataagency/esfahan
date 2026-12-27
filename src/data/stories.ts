import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'wine'
  | 'coffee'
  | 'gift'
  | 'sparkles'
  | 'utensils'
  | 'home'
  | 'crown'
  | 'gem';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-fruit-bowl',
    title: 'میوه‌خوری',
    icon: 'crown',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-1-1',
        headline: 'میوه‌خوری پایه‌دار با تراش الماسی',
        caption: 'درخشش شفاف بلور روی میز پذیرایی در نسخه ساده و لب‌طلایی (اطلاعات نمونه).',
        accentLabel: 'میوه و آجیل',
        targetProductId: 'crystal-fruit-bowl-diamond',
        gradientClass: 'from-[#181d31] via-[#232842] to-[#1f5c6e]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب رنگ و قطر ظرف در صفحه کالا',
        caption: 'می‌توانید نسخه شفاف، لب‌طلایی یا سایزهای مختلف را مستقیماً مقایسه کنید.',
        accentLabel: 'انتخاب تنوع',
        targetProductId: 'crystal-fruit-bowl-diamond',
        gradientClass: 'from-[#232842] via-[#3a2630] to-[#181d31]',
      },
    ],
  },
  {
    id: 'story-dowry',
    title: 'سرویس جهیزیه',
    icon: 'gift',
    badge: 'جدید',
    slides: [
      {
        id: 'st-2-1',
        headline: 'ست‌های یکدست ۱۸ و ۲۴ پارچه',
        caption: 'ترکیب هماهنگ میوه‌خوری، شکلات‌خوری، آجیل‌خوری، پارچ، گلدان و لیوان برای خانه نو.',
        accentLabel: 'جهیزیه عروس',
        targetProductId: 'crystal-dowry-set-18pc',
        gradientClass: 'from-[#232842] via-[#4a2632] to-[#181d31]',
      },
    ],
  },
  {
    id: 'story-candy',
    title: 'شکلات‌خوری',
    icon: 'gem',
    slides: [
      {
        id: 'st-3-1',
        headline: 'شکلات‌خوری درب‌دار طرح خورشیدی',
        caption: 'مناسب سرو شکلات، نقل و شیرینی خشک با دستگیره تراش‌دار.',
        accentLabel: 'پذیرایی شیک',
        targetProductId: 'crystal-candy-dish-star',
        gradientClass: 'from-[#1c2f40] via-[#232842] to-[#1f7a8c]',
      },
    ],
  },
  {
    id: 'story-tea',
    title: 'استکان و لیوان',
    icon: 'coffee',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'ست استکان کمرباریک و نعلبکی',
        caption: 'قابل انتخاب در بسته‌های ۱۲ پارچه یا ۱۸ پارچه به‌همراه لیوان هم‌طرح.',
        accentLabel: 'میز چای',
        targetProductId: 'persian-tea-glass-set',
        gradientClass: 'from-[#181d31] via-[#1f5c6e] to-[#232842]',
      },
    ],
  },
  {
    id: 'story-pitcher',
    title: 'پارچ و بطری',
    icon: 'wine',
    slides: [
      {
        id: 'st-5-1',
        headline: 'سرویس پارچ و لیوان ۷ پارچه',
        caption: 'طراحی تراش لوزی و پایه ضخیم مناسب سرو آب و شربت در مهمانی‌ها.',
        accentLabel: 'ظروف نوشیدنی',
        targetProductId: 'crystal-pitcher-tumblers-7pc',
        gradientClass: 'from-[#152536] via-[#232842] to-[#1f7a8c]',
      },
    ],
  },
  {
    id: 'story-pastry',
    title: 'شیرینی‌خوری',
    icon: 'utensils',
    slides: [
      {
        id: 'st-6-1',
        headline: 'دیس کیک و شیرینی گنبددار',
        caption: 'نگهداری تازه کیک و دسر همراه با جلوه شفاف روی میز.',
        accentLabel: 'سرویس پذیرایی',
        targetProductId: 'crystal-pastry-dome-platter',
        gradientClass: 'from-[#232842] via-[#2d3354] to-[#1f5c6e]',
      },
    ],
  },
  {
    id: 'story-nut',
    title: 'آجیل‌خوری',
    icon: 'sparkles',
    slides: [
      {
        id: 'st-7-1',
        headline: 'سرویس آجیل‌خوری و پیاله روی سینی',
        caption: 'هماهنگی کامل کاسه مرکزی و ۶ پیاله برای دورهمی‌های خانوادگی.',
        accentLabel: 'سرویس پذیرایی',
        targetProductId: 'crystal-nut-bowl-set-7pc',
        gradientClass: 'from-[#181d31] via-[#2a304d] to-[#3a2630]',
      },
    ],
  },
  {
    id: 'story-decor',
    title: 'گلدان دکوری',
    icon: 'home',
    slides: [
      {
        id: 'st-8-1',
        headline: 'گلدان منشوری بلند مناسب کنسول',
        caption: 'فرم مدرن با انکسار طبیعی نور در ارتفاع‌های ۲۸ و ۳۴ سانتی‌متر.',
        accentLabel: 'ظروف دکوری',
        targetProductId: 'crystal-decorative-vase',
        gradientClass: 'from-[#152d3c] via-[#232842] to-[#1f7a8c]',
      },
    ],
  },
];
