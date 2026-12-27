import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  if (BRAND.logoUrl) {
    return (
      <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
        <img
          src={BRAND.logoUrl}
          alt={BRAND.persianName}
          className={
            compact
              ? 'h-9 w-auto max-w-[168px] object-contain rounded-lg shadow-xs'
              : 'h-11 sm:h-12 w-auto max-w-[230px] object-contain rounded-lg shadow-sm'
          }
          referrerPolicy="no-referrer"
        />
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      <span
        className={`font-extrabold tracking-tight ${
          compact ? 'text-sm' : 'text-base sm:text-lg'
        } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
      >
        {BRAND.persianName}
      </span>
    </span>
  );
}
