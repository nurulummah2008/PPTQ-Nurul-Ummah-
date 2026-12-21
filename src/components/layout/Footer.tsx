import { Instagram, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import type { PageRoute } from '../../types/site';
import { NAV_ITEMS, SITE_CONFIG } from '../../data/siteData';
import { BrandMark } from '../ui/BrandMark';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#073122] text-stone-200">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Kolom Lembaga */}
          <div className="space-y-5 lg:col-span-4">
            <button
              type="button"
              onClick={() => onNavigate('beranda')}
              className="cursor-pointer rounded-md text-left focus-visible:outline-white"
            >
              <BrandMark variant="dark" />
            </button>
            <p className="max-w-sm text-sm leading-relaxed text-emerald-50/75">
              {SITE_CONFIG.fullName}. {SITE_CONFIG.description}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('kontak')}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-white/15 text-emerald-50/85 transition-colors hover:border-[#C5A874] hover:text-[#C5A874]"
                aria-label="Instagram PPTQ Nurul Ummah"
                title={`Instagram: ${SITE_CONFIG.contact.instagramHandle}`}
              >
                <Instagram className="h-4 w-4" strokeWidth={1.7} />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('kontak')}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-white/15 text-emerald-50/85 transition-colors hover:border-[#C5A874] hover:text-[#C5A874]"
                aria-label="YouTube PPTQ Nurul Ummah"
                title={`YouTube: ${SITE_CONFIG.contact.youtubeHandle}`}
              >
                <Youtube className="h-4 w-4" strokeWidth={1.7} />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('kontak')}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-white/15 text-emerald-50/85 transition-colors hover:border-[#C5A874] hover:text-[#C5A874]"
                aria-label="Email PPTQ Nurul Ummah"
                title={`Email: ${SITE_CONFIG.contact.email}`}
              >
                <Mail className="h-4 w-4" strokeWidth={1.7} />
              </button>
            </div>
          </div>

          {/* Kolom Navigasi */}
          <div className="lg:col-span-3 lg:pl-6">
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] text-[#C5A874] uppercase">
              Navigasi
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="cursor-pointer text-emerald-50/80 transition-colors hover:text-white"
                  >
                    {item.fullLabel}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('pendaftaran')}
                  className="cursor-pointer text-emerald-50/80 transition-colors hover:text-white"
                >
                  Pendaftaran Santri Baru
                </button>
              </li>
            </ul>
          </div>

          {/* Kolom Program Utama */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] text-[#C5A874] uppercase">
              Informasi
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-emerald-50/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('profil')}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  Visi &amp; Misi
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('pendidikan')}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  Kurikulum Tahfidz
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('program')}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  13 Program Unggulan
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('galeri')}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  Dokumentasi
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('pendaftaran')}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  Jadwal &amp; FAQ PSB
                </button>
              </li>
            </ul>
          </div>

          {/* Kolom Kontak */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] text-[#C5A874] uppercase">
              Kontak &amp; Alamat
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-emerald-50/80">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A874]" strokeWidth={1.6} />
                <span>
                  {SITE_CONFIG.contact.address}
                  <br />
                  {SITE_CONFIG.contact.cityPlaceholder}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A874]" strokeWidth={1.6} />
                <span className="tabular-nums">{SITE_CONFIG.contact.whatsappDisplay}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A874]" strokeWidth={1.6} />
                <span className="break-all">{SITE_CONFIG.contact.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-emerald-50/60 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {SITE_CONFIG.fullName}. Seluruh hak cipta dilindungi.
          </p>
          <p>Data kontak &amp; profil resmi bertanda placeholder dapat diperbarui sebelum publikasi.</p>
        </div>
      </div>
    </footer>
  );
}
