import { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import type { GalleryCategory, PageRoute } from '../types/site';
import { GALLERY_ITEMS } from '../data/siteData';
import { PageBanner } from '../components/ui/PageBanner';
import { EditorialImage } from '../components/ui/EditorialImage';

interface GaleriPageProps {
  onNavigate: (page: PageRoute) => void;
}

const GALLERY_CATEGORIES: ('Semua' | GalleryCategory)[] = [
  'Semua',
  'Santri Putra',
  'Santriwati',
  "Halaqah Al-Qur'an",
  'Kegiatan Pendidikan',
  'Kegiatan Kepesantrenan',
  'Event dan Perlombaan',
];

export function GaleriPage({ onNavigate }: GaleriPageProps) {
  const [mediaFilter, setMediaFilter] = useState<'semua' | 'foto' | 'video'>('semua');
  const [categoryFilter, setCategoryFilter] = useState<'Semua' | GalleryCategory>('Semua');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    return GALLERY_ITEMS.filter((item) => {
      const matchType = mediaFilter === 'semua' || item.type === mediaFilter;
      const matchCat = categoryFilter === 'Semua' || item.category === categoryFilter;
      return matchType && matchCat;
    });
  }, [mediaFilter, categoryFilter]);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <div className="bg-white">
      <PageBanner
        breadcrumbLabel="Galeri"
        kicker="Dokumentasi"
        title="Galeri Foto & Video"
        description="Kumpulan dokumentasi aktivitas santri putra, santriwati, halaqah Al-Qur'an, pembelajaran, dan berbagai agenda resmi pesantren. Seluruh foto saat ini bersifat ilustratif dan siap diganti dengan dokumentasi asli."
        onNavigate={onNavigate}
      />

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        {/* Filter Media (Foto / Video) & Kategori */}
        <div className="space-y-5 border-b border-stone-200 pb-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="group"
              aria-label="Filter jenis media"
              className="inline-flex w-fit items-center gap-1 rounded-lg bg-[#F1EDE4] p-1"
            >
              {(
                [
                  { id: 'semua', label: 'Semua Media' },
                  { id: 'foto', label: 'Foto' },
                  { id: 'video', label: 'Video' },
                ] as const
              ).map((tab) => {
                const active = mediaFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setMediaFilter(tab.id);
                      setLightboxIndex(null);
                    }}
                    className={`cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-white text-[#0B4631] shadow-sm'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-stone-500 tabular-nums">
              {filteredItems.length} item dokumentasi
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori galeri"
            className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const active = categoryFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setCategoryFilter(category);
                    setLightboxIndex(null);
                  }}
                  className={`cursor-pointer whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[#0B4631] text-white'
                      : 'border border-stone-200 bg-white text-stone-600 hover:border-[#0B4631]/40 hover:text-[#0B4631]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Modern Responsive Grid */}
        {filteredItems.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-serif text-xl font-semibold text-stone-800">
              Belum ada dokumentasi pada kategori ini
            </p>
            <button
              type="button"
              onClick={() => {
                setMediaFilter('semua');
                setCategoryFilter('Semua');
              }}
              className="mt-4 cursor-pointer rounded-md border border-[#0B4631] px-4 py-2 text-xs font-semibold text-[#0B4631] transition-colors hover:bg-[#0B4631] hover:text-white"
            >
              Tampilkan Semua
            </button>
          </div>
        ) : (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, idx) => (
              <figure
                key={item.id}
                className={`group flex flex-col ${
                  item.aspectRatio === 'wide' ? 'sm:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="relative w-full cursor-pointer overflow-hidden rounded-xl text-left focus-visible:outline-[#0B4631]"
                  aria-label={`Perbesar ${item.title}`}
                >
                  <EditorialImage
                    src={item.image}
                    alt={item.imageAlt || item.title}
                    className={
                      item.aspectRatio === 'wide'
                        ? 'aspect-[16/9] w-full'
                        : 'aspect-[4/3] w-full'
                    }
                    imgClassName="group-hover:scale-[1.03]"
                  />

                  {item.type === 'video' ? (
                    <span className="absolute inset-0 flex items-center justify-center bg-stone-950/35 transition-colors group-hover:bg-stone-950/45">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-[#0B4631] shadow-lg transition-transform group-hover:scale-105">
                        <Play className="ml-0.5 h-5 w-5 fill-current" />
                      </span>
                    </span>
                  ) : null}
                </button>

                <figcaption className="mt-3 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs text-stone-500">
                      <span className="font-medium text-[#9C7A43]">{item.category}</span>
                      <span className="mx-1.5" aria-hidden="true">
                        ·
                      </span>
                      <span>{item.datePlaceholder}</span>
                    </p>
                    <h2 className="mt-1 font-serif text-lg font-semibold text-stone-900">
                      {item.title}
                    </h2>
                  </div>
                  {item.type === 'video' ? (
                    <span className="shrink-0 pt-1 text-xs font-medium text-[#0B4631]">
                      Video
                    </span>
                  ) : null}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </section>

      {/* Lightbox Interaktif */}
      {activeItem && lightboxIndex !== null ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/90 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute top-5 right-5 z-20 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-stone-900/70 text-white transition-colors hover:bg-white hover:text-stone-900"
            aria-label="Tutup lightbox"
          >
            <X className="h-5 w-5" />
          </button>

          {filteredItems.length > 1 ? (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
                className="absolute left-4 z-20 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-stone-900/70 text-white transition-colors hover:bg-white hover:text-stone-900 sm:left-6"
                aria-label="Dokumentasi sebelumnya"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
                className="absolute right-4 z-20 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-stone-900/70 text-white transition-colors hover:bg-white hover:text-stone-900 sm:right-6"
                aria-label="Dokumentasi berikutnya"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          ) : null}

          <div
            className="relative flex w-full max-w-5xl flex-col items-center animate-fade-in-soft"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full overflow-hidden rounded-xl bg-stone-900">
              <img
                src={activeItem.image}
                alt={activeItem.imageAlt || activeItem.title}
                referrerPolicy="no-referrer"
                className="max-h-[72vh] w-full object-contain"
              />
              {activeItem.type === 'video' ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-stone-950/60 px-6 text-center text-white">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/40 bg-white/10">
                    <Play className="ml-0.5 h-6 w-6 fill-current" />
                  </div>
                  <p className="mt-4 max-w-md text-sm text-stone-200">
                    Slot pemutar video resmi (YouTube / file video dokumentasi) siap dihubungkan
                    setelah tautan resmi lembaga tersedia.
                  </p>
                </div>
              ) : null}
            </div>

            <div className="mt-4 flex w-full flex-col justify-between gap-2 text-stone-200 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs text-[#D8BE8C]">
                  {activeItem.category} · {activeItem.datePlaceholder}
                </p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-white">
                  {activeItem.title}
                </h3>
                <p className="mt-1 text-xs text-stone-300">{activeItem.caption}</p>
              </div>
              <p className="shrink-0 text-xs text-stone-400 tabular-nums">
                {lightboxIndex + 1} / {filteredItems.length}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
