import { SITE_CONFIG } from '../../data/siteData';

interface BrandMarkProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

/**
 * Tempat khusus untuk logo resmi PPTQ Nurul Ummah.
 * Tidak membuat logo baru — otomatis menampilkan file gambar apabila
 * SITE_CONFIG.logoUrl sudah diisi.
 */
export function BrandMark({ variant = 'light', compact = false }: BrandMarkProps) {
  const isDarkSurface = variant === 'dark';

  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      {SITE_CONFIG.logoUrl ? (
        <img
          src={SITE_CONFIG.logoUrl}
          alt={`Logo resmi ${SITE_CONFIG.shortName}`}
          referrerPolicy="no-referrer"
          className="h-9 w-9 object-contain shrink-0"
        />
      ) : (
        <span
          aria-label="Slot logo resmi PPTQ Nurul Ummah"
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-dashed text-[10px] font-medium tracking-wide ${
            isDarkSurface
              ? 'border-white/40 bg-white/5 text-white/80'
              : 'border-[#9C7A43]/60 bg-[#F8F6F1] text-[#0B4631]'
          }`}
          title="Tempat untuk logo resmi PPTQ Nurul Ummah"
        >
          LOGO
        </span>
      )}
      <span
        className={`font-serif font-semibold tracking-tight ${
          compact ? 'text-[17px]' : 'text-lg'
        } ${isDarkSurface ? 'text-white' : 'text-[#0B4631]'}`}
      >
        {SITE_CONFIG.shortName}
      </span>
    </span>
  );
}
