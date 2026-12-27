export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandContact {
  city: string;
  address: string;
  landlines: string[];
  mobile: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  businessCardUrl?: string;
  contact: BrandContact;
  palette: BrandPalette;
  searchKeywords: string[];
}

const baseUrl = import.meta.env.BASE_URL || '/';

export const BRAND: BrandConfig = {
  id: 'isfahan_glass_store',
  persianName: 'نمایندگی بلور و شیشه اصفهان',
  latinName: '',
  domainTitle: 'عرضه تخصصی ظروف بلوری، شیشه‌ای، پذیرایی و جهیزیه',
  slogan: 'شفافیت اصیل، شکوه پذیرایی',
  description:
    'نمایندگی بلور و شیشه اصفهان — عرضه‌کننده تخصصی انواع ظروف بلور و شیشه، سرویس‌های پذیرایی و غذاخوری، لیوان، استکان، پارچ، میوه‌خوری، شکلات‌خوری و ملزومات خانه، آشپزخانه و جهیزیه در اصفهان.',
  previewNotice: 'پیش‌نمایش طراحی؛ تصاویر، محصولات، قیمت‌ها و موجودی نمایشی و نمونه هستند.',
  logoUrl: `${baseUrl}assets/aistudio/isfahan_glass_banner_logo.jpg`,
  businessCardUrl: `${baseUrl}assets/aistudio/isfahan_glass_card.jpg`,
  contact: {
    city: 'اصفهان',
    address: 'خیابان عبدالرزاق، بین خیابان حکیم و خیابان سنبلستان، روبروی بانک ایران زمین',
    landlines: ['۳۴۷۱۹۳۳۰', '۳۴۷۱۹۰۹۸'],
    mobile: '۰۹۱۳۳۰۵۹۹۴۷',
  },
  palette: {
    primary: '#c93b3b',
    primaryHover: '#a92e2e',
    primarySoft: 'rgba(201, 59, 59, 0.1)',
    secondary: '#1f7a8c',
    background: '#f5f9fb',
    surface: '#ffffff',
    surfaceAlt: '#eaf3f7',
    text: '#181d31',
    muted: '#5b657e',
    border: '#dce7ee',
    dark: '#232842',
    darkElevated: '#2d3354',
  },
  searchKeywords: [
    'میوه‌خوری بلور',
    'شکلات‌خوری درب‌دار',
    'استکان و نعلبکی',
    'پارچ و لیوان',
    'سرویس جهیزیه',
    'گلدان کریستال',
    'شیرینی‌خوری پایه‌دار',
    'آجیل‌خوری',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
