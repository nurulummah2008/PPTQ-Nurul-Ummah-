import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Search, X } from 'lucide-react';
import type { NewsCategory, NewsItem, PageRoute } from '../types/site';
import { NEWS_ITEMS } from '../data/siteData';
import { PageBanner } from '../components/ui/PageBanner';
import { EditorialImage } from '../components/ui/EditorialImage';

interface BeritaPageProps {
  selectedArticle: NewsItem | null;
  onSelectArticle: (article: NewsItem | null) => void;
  onNavigate: (page: PageRoute) => void;
}

const NEWS_CATEGORIES: ('Semua' | NewsCategory)[] = [
  'Semua',
  'Program Tahfidz',
  'Kegiatan Santri',
  'Pengumuman',
  'Sosial & Syiar',
  'Pendidikan',
];

export function BeritaPage({ selectedArticle, onSelectArticle, onNavigate }: BeritaPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'Semua' | NewsCategory>('Semua');

  const filteredNews = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return NEWS_ITEMS.filter((item) => {
      const matchCategory = activeCategory === 'Semua' || item.category === activeCategory;
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });
  }, [activeCategory, searchQuery]);

  // Tampilan Detail Berita
  if (selectedArticle) {
    const related = NEWS_ITEMS.filter((item) => item.id !== selectedArticle.id).slice(0, 3);

    return (
      <div className="bg-white">
        <section className="border-b border-[#E4DDD0] bg-[#F8F6F1]">
          <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
            <button
              type="button"
              onClick={() => onSelectArticle(null)}
              className="mb-8 inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#0B4631] transition-colors hover:text-[#9C7A43]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Kembali ke Daftar Berita</span>
            </button>

            <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
              <span className="font-medium text-[#9C7A43]">{selectedArticle.category}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedArticle.publishedDate}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedArticle.author}</span>
            </div>

            <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight text-stone-900 sm:text-4xl">
              {selectedArticle.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-stone-600">
              {selectedArticle.excerpt}
            </p>
          </div>
        </section>

        <article className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
          <EditorialImage
            src={selectedArticle.image}
            alt={selectedArticle.imageAlt || selectedArticle.title}
            className="aspect-[16/9] w-full rounded-xl"
            priority
          />
          <p className="mt-3 text-xs italic text-stone-500">
            Dokumentasi ilustratif — dapat diganti dengan foto liputan resmi PPTQ Nurul Ummah.
          </p>

          <div className="mx-auto mt-10 max-w-prose space-y-6 text-[16px] leading-[1.85] text-stone-700">
            {selectedArticle.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}

            {selectedArticle.isPlaceholderNotice ? (
              <div className="rounded-xl border border-[#E4DDD0] bg-[#F8F6F1] p-5 text-xs leading-relaxed text-stone-600">
                Naskah di atas merupakan contoh struktur berita (placeholder) untuk memudahkan
                publikasi resmi setelah laporan kegiatan dan tanggal faktual tersedia.
              </div>
            ) : null}
          </div>

          {/* Berita Terkait */}
          <div className="mt-16 border-t border-stone-200 pt-12">
            <h2 className="font-serif text-2xl font-semibold text-stone-900">Berita Terkait</h2>
            <div className="mt-8 grid gap-7 sm:grid-cols-3">
              {related.map((item) => (
                <article
                  key={item.id}
                  onClick={() => {
                    onSelectArticle(item);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="group flex cursor-pointer flex-col"
                >
                  <EditorialImage
                    src={item.image}
                    alt={item.imageAlt || item.title}
                    className="aspect-[4/3] w-full rounded-lg"
                    imgClassName="group-hover:scale-[1.04]"
                  />
                  <p className="mt-3 text-xs text-[#9C7A43]">{item.category}</p>
                  <h3 className="mt-1 font-serif text-base font-semibold leading-snug text-stone-900 transition-colors group-hover:text-[#0B4631]">
                    {item.title}
                  </h3>
                </article>
              ))}
            </div>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="bg-white">
      <PageBanner
        breadcrumbLabel="Berita & Kegiatan"
        kicker="Portal Informasi"
        title="Berita & Kegiatan Pesantren"
        description="Publikasi resmi kegiatan santri, agenda tahfidz, program sosial, serta pengumuman penting bagi wali santri, alumni, dan masyarakat."
        onNavigate={onNavigate}
      />

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        {/* Toolbar Pencarian & Filter */}
        <div className="flex flex-col gap-5 border-b border-stone-200 pb-8 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter kategori berita"
            className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1"
          >
            {NEWS_CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`cursor-pointer whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[#0B4631] text-white'
                      : 'border border-stone-200 bg-white text-stone-600 hover:border-[#0B4631]/40 hover:text-[#0B4631]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-stone-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari berita atau kegiatan..."
              aria-label="Cari berita atau kegiatan"
              className="w-full rounded-md border border-stone-300 bg-white py-2.5 pr-9 pl-10 text-sm text-stone-800 placeholder:text-stone-400 transition-colors focus:border-[#0B4631] focus:outline-none"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer p-1 text-stone-400 hover:text-stone-700"
                aria-label="Hapus pencarian"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </div>
        </div>

        {/* Daftar Berita */}
        {filteredNews.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-serif text-xl font-semibold text-stone-800">
              Tidak ada berita yang cocok
            </p>
            <p className="mt-2 text-sm text-stone-500">
              Coba kata kunci lain atau tampilkan semua kategori berita.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('Semua');
              }}
              className="mt-5 cursor-pointer rounded-md border border-[#0B4631] px-4 py-2 text-xs font-semibold text-[#0B4631] transition-colors hover:bg-[#0B4631] hover:text-white"
            >
              Reset Pencarian
            </button>
          </div>
        ) : (
          <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {filteredNews.map((article) => (
              <article
                key={article.id}
                onClick={() => {
                  onSelectArticle(article);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="group flex cursor-pointer flex-col"
              >
                <EditorialImage
                  src={article.image}
                  alt={article.imageAlt || article.title}
                  className="aspect-[16/10] w-full rounded-xl"
                  imgClassName="group-hover:scale-[1.04]"
                />
                <div className="mt-4 flex flex-1 flex-col">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                    <span className="font-medium text-[#9C7A43]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.publishedDate}</span>
                  </div>
                  <h2 className="mt-2 font-serif text-xl font-semibold leading-snug text-stone-900 transition-colors group-hover:text-[#0B4631]">
                    {article.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-stone-600">{article.excerpt}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-semibold text-[#0B4631]">
                    <span>Baca selengkapnya</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
