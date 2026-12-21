import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { PageRoute } from '../../types/site';
import { NAV_ITEMS } from '../../data/siteData';
import { BrandMark } from '../ui/BrandMark';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? 'border-b border-stone-200/90 bg-white/95 backdrop-blur-md shadow-[0_1px_12px_rgba(11,70,49,0.05)]'
          : 'border-b border-stone-200/70 bg-white'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        {/* Zona 1: Slot logo resmi + nama lembaga */}
        <button
          type="button"
          onClick={() => handleLinkClick('beranda')}
          className="cursor-pointer rounded-md focus-visible:outline-[#0B4631]"
          aria-label="Kembali ke Beranda PPTQ Nurul Ummah"
        >
          <BrandMark compact />
        </button>

        {/* Zona 2: Navigasi utama satu baris */}
        <nav aria-label="Navigasi utama" className="hidden items-center gap-5 lg:flex xl:gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={`relative cursor-pointer whitespace-nowrap shrink-0 py-1.5 text-[13.5px] font-medium transition-colors ${
                  isActive ? 'text-[#0B4631]' : 'text-stone-600 hover:text-[#0B4631]'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute right-0 bottom-0 left-0 h-[1.5px] bg-[#0B4631] transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zona 3: Satu tombol aksi utama (Pendaftaran) & tombol menu mobile */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('pendaftaran')}
            className={`hidden cursor-pointer whitespace-nowrap shrink-0 rounded-md px-4 py-2 text-[13px] font-medium transition-colors lg:inline-flex ${
              currentPage === 'pendaftaran'
                ? 'bg-[#073122] text-white'
                : 'bg-[#0B4631] text-white hover:bg-[#115C41]'
            }`}
          >
            Pendaftaran
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-md border border-stone-200 text-stone-800 transition-colors hover:border-[#0B4631] hover:text-[#0B4631] lg:hidden"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile Drawer */}
      {mobileOpen ? (
        <div className="fixed inset-x-0 top-[72px] bottom-0 z-40 flex flex-col justify-between overflow-y-auto border-t border-stone-200 bg-white px-6 py-6 lg:hidden animate-fade-in-soft">
          <nav aria-label="Navigasi mobile" className="divide-y divide-stone-100">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className={`flex w-full cursor-pointer items-center justify-between py-4 text-left text-base font-medium transition-colors ${
                    isActive ? 'text-[#0B4631]' : 'text-stone-700 hover:text-[#0B4631]'
                  }`}
                >
                  <span>{item.fullLabel}</span>
                  {isActive ? (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#9C7A43]" aria-hidden="true" />
                  ) : null}
                </button>
              );
            })}
          </nav>

          <div className="mt-8 space-y-3 border-t border-stone-200 pt-6">
            <button
              type="button"
              onClick={() => handleLinkClick('pendaftaran')}
              className="w-full cursor-pointer rounded-md bg-[#0B4631] px-5 py-3.5 text-center text-sm font-medium text-white transition-colors hover:bg-[#115C41]"
            >
              Informasi Pendaftaran (PSB)
            </button>
            <p className="text-center text-xs text-stone-500">
              Pondok Pesantren Tahfidzul Qur'an Nurul Ummah
            </p>
          </div>
        </div>
      ) : null}
    </header>
  );
}
