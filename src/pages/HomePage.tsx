import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { ActivityCategory, NewsItem, PageRoute, ProgramItem } from '../types/site';
import {
  ACTIVITY_HIGHLIGHTS,
  CORE_VALUES,
  MEDIA_ASSETS,
  NEWS_ITEMS,
  PROGRAMS,
} from '../data/siteData';
import { EditorialImage } from '../components/ui/EditorialImage';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ProgramDetailModal } from '../components/ui/ProgramDetailModal';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenNews: (article: NewsItem) => void;
}

const ACTIVITY_FILTERS: ('Semua' | ActivityCategory)[] = [
  'Semua',
  'Kegiatan Tahfidz',
  'Kegiatan Pembelajaran',
  'Kegiatan Kepesantrenan',
  'Kegiatan Leadership',
  'Kegiatan Sosial',
  'Kegiatan Outdoor',
];

export function HomePage({ onNavigate, onOpenNews }: HomePageProps) {
  const [selectedActivity, setSelectedActivity] = useState<'Semua' | ActivityCategory>('Semua');
  const [activeProgram, setActiveProgram] = useState<ProgramItem | null>(null);

  // Pisahkan program utama bergambar (6 slot) dan daftar program lanjutan (7 item)
  // agar seluruh 13 program tampil rapi tanpa menduplikasi foto.
  const featuredPrograms = useMemo(() => PROGRAMS.filter((p) => Boolean(p.image)), []);
  const catalogPrograms = useMemo(() => PROGRAMS.filter((p) => !p.image), []);

  const filteredActivities = useMemo(() => {
    if (selectedActivity === 'Semua') return ACTIVITY_HIGHLIGHTS;
    return ACTIVITY_HIGHLIGHTS.filter((item) => item.category === selectedActivity);
  }, [selectedActivity]);

  const leadNews = NEWS_ITEMS[0];
  const secondaryNews = NEWS_ITEMS.slice(1, 4);

  return (
    <div className="bg-white">
      {/* 2. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#073122]">
        <div className="relative min-h-[580px] w-full sm:min-h-[640px] lg:min-h-[700px]">
          <img
            src={MEDIA_ASSETS.heroPavilion}
            alt="Santri PPTQ Nurul Ummah mengikuti halaqah Al-Qur'an di serambi pesantren"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#052318]/92 via-[#073122]/65 to-[#073122]/35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#052318]/80 via-[#073122]/45 to-transparent"
          />

          <div className="relative z-10 mx-auto flex min-h-[580px] max-w-7xl flex-col justify-end px-5 py-16 sm:min-h-[640px] sm:px-8 sm:py-24 lg:min-h-[700px] lg:justify-center">
            <div className="max-w-2xl space-y-6 animate-fade-in-soft">
              <p className="text-xs font-medium tracking-[0.16em] text-[#D8BE8C] uppercase">
                Pondok Pesantren Tahfidzul Qur'an Nurul Ummah
              </p>

              <h1 className="font-serif text-[2.15rem] leading-[1.16] font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.45rem]">
                Menumbuhkan Generasi Qur'ani, Berilmu, dan Berakhlak Mulia
              </h1>

              <p className="max-w-xl text-[15px] leading-relaxed text-emerald-50/90 sm:text-lg">
                PPTQ Nurul Ummah, lembaga pendidikan Islam yang berkomitmen membina generasi
                penghafal Al-Qur'an melalui pendidikan, pembiasaan, dan pendampingan yang terarah.
              </p>

              <div className="flex flex-col gap-3 pt-3 sm:flex-row sm:items-center sm:gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('pendaftaran')}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-md bg-white px-6 py-3.5 text-sm font-semibold text-[#0B4631] transition-colors hover:bg-[#F1EDE4]"
                >
                  <span>Informasi Pendaftaran</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('profil')}
                  className="inline-flex cursor-pointer items-center justify-center rounded-md border border-white/40 bg-white/10 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-[2px] transition-colors hover:border-white hover:bg-white/20"
                >
                  Mengenal Pesantren
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTRODUCTION SECTION */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <EditorialImage
              src={MEDIA_ASSETS.introClassroom}
              alt="Aktivitas pembelajaran santri di ruang belajar PPTQ Nurul Ummah"
              className="aspect-[4/3] h-full w-full rounded-xl"
              imgClassName="hover:scale-[1.03]"
            />
          </div>

          <div className="flex flex-col justify-center space-y-6 lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.14em] text-[#9C7A43] uppercase">
              Pengenalan Lembaga
            </p>
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-stone-900 sm:text-[2.4rem] sm:leading-[1.18]">
              Mengenal PPTQ Nurul Ummah
            </h2>
            <p className="text-[15.5px] leading-relaxed text-stone-600">
              Pondok Pesantren Tahfidzul Qur'an Nurul Ummah hadir sebagai lingkungan pendidikan
              Islam yang terstruktur, tenang, dan berorientasi pada pembentukan karakter Qur'ani.
              Seluruh proses pembinaan dirancang untuk mendampingi santri menjaga kedekatan dengan
              Al-Qur'an, memahami ilmu agama, dan menumbuhkan adab dalam kehidupan sehari-hari.
            </p>
            <p className="text-[15.5px] leading-relaxed text-stone-600">
              Melalui sinergi antara guru, pembina asrama, dan orang tua, pesantren terus
              berkomitmen menghadirkan pendampingan yang tertib, transparan, dan mudah diakses oleh
              wali santri maupun masyarakat luas.
            </p>

            <div className="grid grid-cols-2 gap-6 border-t border-stone-200 pt-6 sm:grid-cols-3">
              <div>
                <p className="font-serif text-2xl font-semibold text-[#0B4631] tabular-nums">13</p>
                <p className="mt-1 text-xs text-stone-500">Program Unggulan</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-[#0B4631] tabular-nums">4</p>
                <p className="mt-1 text-xs text-stone-500">Nilai Utama Pendidikan</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-serif text-2xl font-semibold text-[#0B4631]">Terarah</p>
                <p className="mt-1 text-xs text-stone-500">Sistem Pendampingan</p>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('profil')}
                className="group inline-flex cursor-pointer items-center gap-2 border-b border-[#0B4631] pb-1 text-sm font-semibold text-[#0B4631] transition-colors hover:border-[#9C7A43] hover:text-[#9C7A43]"
              >
                <span>Selengkapnya</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CORE VALUES */}
      <section className="border-y border-[#E4DDD0] bg-[#F8F6F1]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
          <SectionHeading
            kicker="Nilai Dasar Pendidikan"
            title="Empat Landasan Pembinaan Santri"
            description="Arah pendidikan PPTQ Nurul Ummah dibangun di atas nilai-nilai utama yang menyatukan hafalan Al-Qur'an, keilmuan, karakter, dan kemandirian."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((val) => (
              <article
                key={val.index}
                className="flex flex-col justify-between rounded-xl border border-[#E4DDD0] bg-white p-7 transition-shadow duration-200 hover:shadow-[0_8px_28px_rgba(11,70,49,0.06)]"
              >
                <div>
                  <span className="font-serif text-2xl font-medium text-[#9C7A43] tabular-nums">
                    {val.index}
                  </span>
                  <h3 className="mt-5 font-serif text-xl font-semibold leading-snug text-stone-900">
                    {val.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-stone-600">{val.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PROGRAM UNGGULAN */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          kicker="Program Unggulan"
          title="Pembinaan Al-Qur'an yang Terstruktur dan Beragam"
          description="Seluruh program dirancang saling melengkapi — mulai dari halaqah harian, evaluasi berkala, hingga kegiatan syiar dan pengabdian kepada masyarakat."
          action={
            <button
              type="button"
              onClick={() => onNavigate('program')}
              className="group inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#0B4631] transition-colors hover:text-[#9C7A43]"
            >
              <span>Lihat Semua Program</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          }
        />

        {/* Grid 6 Program Visual Utama */}
        <div className="mt-12 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {featuredPrograms.map((program) => (
            <article
              key={program.id}
              onClick={() => setActiveProgram(program)}
              className="group flex cursor-pointer flex-col"
            >
              <EditorialImage
                src={program.image}
                alt={program.imageAlt || program.name}
                className="aspect-[4/3] w-full rounded-xl"
                imgClassName="group-hover:scale-[1.04]"
              />
              <div className="mt-4 flex flex-1 flex-col">
                <p className="text-xs text-stone-500">
                  <span className="tabular-nums text-[#9C7A43]">{program.index}</span>
                  <span className="mx-2" aria-hidden="true">
                    ·
                  </span>
                  <span>{program.category}</span>
                </p>
                <h3 className="mt-1.5 font-serif text-xl font-semibold text-stone-900 transition-colors group-hover:text-[#0B4631]">
                  {program.name}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-stone-600">
                  {program.shortDescription}
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B4631]">
                  <span>Rincian Program</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Katalog Tipografi 7 Program Pelengkap agar seluruh 13 program tampil di Beranda */}
        <div className="mt-16 border-t border-stone-200 pt-12">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h3 className="font-serif text-2xl font-semibold text-stone-900">
              Rangkaian Program Evaluasi &amp; Syiar Lainnya
            </h3>
            <p className="text-xs text-stone-500">
              Klik salah satu program untuk melihat tujuan dan mekanisme pelaksanaan
            </p>
          </div>

          <div className="grid divide-y divide-stone-200 border-y border-stone-200 md:grid-cols-2 md:divide-y-0">
            {catalogPrograms.map((program, idx) => (
              <button
                key={program.id}
                type="button"
                onClick={() => setActiveProgram(program)}
                className={`group flex w-full cursor-pointer items-start justify-between gap-4 px-1 py-5 text-left transition-colors hover:bg-[#F8F6F1] sm:px-4 ${
                  idx % 2 === 1 ? 'md:border-l md:border-stone-200' : ''
                } ${idx >= 2 ? 'md:border-t md:border-stone-200' : ''}`}
              >
                <div className="flex items-start gap-4">
                  <span className="pt-0.5 text-xs font-semibold text-[#9C7A43] tabular-nums">
                    {program.index}
                  </span>
                  <div>
                    <h4 className="font-serif text-lg font-semibold text-stone-900 transition-colors group-hover:text-[#0B4631]">
                      {program.name}
                    </h4>
                    <p className="mt-1 text-xs text-stone-500">{program.category}</p>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-stone-600">
                      {program.shortDescription}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-stone-400 transition-colors group-hover:text-[#0B4631]" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 6. AKTIVITAS DAN KEHIDUPAN SANTRI */}
      <section className="border-t border-[#E4DDD0] bg-[#FAF9F6]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
          <SectionHeading
            kicker="Kehidupan Pesantren"
            title="Aktivitas dan Keseharian Santri"
            description="Potret suasana pembinaan tahfidz, pembelajaran, kepemimpinan, kegiatan sosial, dan aktivitas luar ruang di lingkungan pesantren."
            action={
              <button
                type="button"
                onClick={() => onNavigate('galeri')}
                className="group inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#0B4631] transition-colors hover:text-[#9C7A43]"
              >
                <span>Buka Galeri Lengkap</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            }
          />

          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="Filter kategori aktivitas santri"
            className="no-scrollbar mt-10 flex items-center gap-2 overflow-x-auto pb-2"
          >
            {ACTIVITY_FILTERS.map((category) => {
              const active = selectedActivity === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedActivity(category)}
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

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredActivities.map((item) => (
              <figure key={item.id} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => onNavigate('galeri')}
                  className="w-full cursor-pointer text-left"
                >
                  <EditorialImage
                    src={item.image}
                    alt={item.imageAlt || item.title}
                    className={`${item.aspectClass || 'aspect-[4/3]'} w-full rounded-xl`}
                    imgClassName="group-hover:scale-[1.03]"
                  />
                  <figcaption className="mt-3.5 space-y-1">
                    <p className="text-xs text-[#9C7A43]">{item.category}</p>
                    <h3 className="font-serif text-lg font-semibold text-stone-900 transition-colors group-hover:text-[#0B4631]">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-stone-600">{item.caption}</p>
                  </figcaption>
                </button>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 7. BERITA DAN INFORMASI TERBARU */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          kicker="Publikasi & Informasi"
          title="Berita dan Kegiatan Terbaru"
          description="Kanal informasi kegiatan santri, agenda tahfidz, serta pengumuman resmi PPTQ Nurul Ummah."
          action={
            <button
              type="button"
              onClick={() => onNavigate('berita')}
              className="group inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#0B4631] transition-colors hover:text-[#9C7A43]"
            >
              <span>Arsip Berita</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          }
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Lead Article */}
          <article
            onClick={() => onOpenNews(leadNews)}
            className="group flex cursor-pointer flex-col lg:col-span-7"
          >
            <EditorialImage
              src={leadNews.image}
              alt={leadNews.imageAlt || leadNews.title}
              className="aspect-[16/10] w-full rounded-xl"
              imgClassName="group-hover:scale-[1.03]"
            />
            <div className="mt-5 space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                <span className="font-medium text-[#9C7A43]">{leadNews.category}</span>
                <span aria-hidden="true">·</span>
                <span>{leadNews.publishedDate}</span>
              </div>
              <h3 className="font-serif text-2xl font-semibold leading-snug text-stone-900 transition-colors group-hover:text-[#0B4631] sm:text-3xl">
                {leadNews.title}
              </h3>
              <p className="text-[15px] leading-relaxed text-stone-600">{leadNews.excerpt}</p>
              <span className="inline-flex items-center gap-1.5 pt-1 text-sm font-semibold text-[#0B4631]">
                <span>Baca selengkapnya</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </article>

          {/* Secondary News Stack */}
          <div className="flex flex-col divide-y divide-stone-200 border-t border-stone-200 lg:col-span-5 lg:border-t-0">
            {secondaryNews.map((item) => (
              <article
                key={item.id}
                onClick={() => onOpenNews(item)}
                className="group grid cursor-pointer grid-cols-12 items-start gap-4 py-6 first:lg:pt-0"
              >
                <div className="col-span-4">
                  <EditorialImage
                    src={item.image}
                    alt={item.imageAlt || item.title}
                    className="aspect-[4/3] w-full rounded-lg"
                    imgClassName="group-hover:scale-[1.04]"
                  />
                </div>
                <div className="col-span-8 space-y-1.5">
                  <p className="text-xs text-stone-500">
                    <span className="font-medium text-[#9C7A43]">{item.category}</span>
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    <span className="truncate">{item.publishedDate}</span>
                  </p>
                  <h3 className="font-serif text-[17px] font-semibold leading-snug text-stone-900 transition-colors group-hover:text-[#0B4631]">
                    {item.title}
                  </h3>
                  <p className="line-clamp-2 text-xs leading-relaxed text-stone-600">
                    {item.excerpt}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CALL TO ACTION */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:pb-28">
        <div className="overflow-hidden rounded-2xl bg-[#0B4631] px-7 py-14 text-center sm:px-14 sm:py-20">
          <div className="mx-auto max-w-2xl space-y-5">
            <p className="text-xs font-medium tracking-[0.16em] text-[#D8BE8C] uppercase">
              Penerimaan Santri Baru &amp; Kunjungan
            </p>
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Bersama Menyiapkan Generasi Qur'ani
            </h2>
            <p className="text-[15px] leading-relaxed text-emerald-50/85 sm:text-base">
              Kami mengundang calon wali santri, masyarakat, dan calon mitra untuk mengenal lebih
              dekat sistem pendidikan serta kegiatan pembinaan di PPTQ Nurul Ummah.
            </p>
            <div className="flex flex-col items-center justify-center gap-3 pt-3 sm:flex-row sm:gap-4">
              <button
                type="button"
                onClick={() => onNavigate('pendaftaran')}
                className="w-full cursor-pointer rounded-md bg-white px-6 py-3.5 text-sm font-semibold text-[#0B4631] transition-colors hover:bg-[#F1EDE4] sm:w-auto"
              >
                Informasi Pendaftaran
              </button>
              <button
                type="button"
                onClick={() => onNavigate('kontak')}
                className="w-full cursor-pointer rounded-md border border-white/35 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/10 sm:w-auto"
              >
                Hubungi Kami
              </button>
            </div>
          </div>
        </div>
      </section>

      <ProgramDetailModal
        program={activeProgram}
        onClose={() => setActiveProgram(null)}
        onNavigate={onNavigate}
      />
    </div>
  );
}
