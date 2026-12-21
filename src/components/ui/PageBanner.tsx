import { ChevronRight } from 'lucide-react';
import type { PageRoute } from '../../types/site';

interface PageBannerProps {
  breadcrumbLabel: string;
  kicker?: string;
  title: string;
  description: string;
  onNavigate: (page: PageRoute) => void;
}

export function PageBanner({
  breadcrumbLabel,
  kicker,
  title,
  description,
  onNavigate,
}: PageBannerProps) {
  return (
    <section className="border-b border-[#E4DDD0] bg-[#F8F6F1]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-stone-500">
          <button
            type="button"
            onClick={() => onNavigate('beranda')}
            className="cursor-pointer transition-colors hover:text-[#0B4631]"
          >
            Beranda
          </button>
          <ChevronRight className="h-3.5 w-3.5 text-stone-400" aria-hidden="true" />
          <span className="font-medium text-stone-800">{breadcrumbLabel}</span>
        </nav>

        <div className="max-w-3xl space-y-4">
          {kicker ? (
            <p className="text-xs font-medium tracking-[0.14em] text-[#9C7A43] uppercase">
              {kicker}
            </p>
          ) : null}
          <h1 className="font-serif text-3xl font-semibold tracking-tight text-stone-900 sm:text-5xl sm:leading-[1.15]">
            {title}
          </h1>
          <p className="max-w-2xl text-[15px] leading-relaxed text-stone-600 sm:text-base">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
