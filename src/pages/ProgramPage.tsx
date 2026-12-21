import { useMemo, useState } from 'react';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import type { PageRoute, ProgramCategory, ProgramItem } from '../types/site';
import { PROGRAMS } from '../data/siteData';
import { PageBanner } from '../components/ui/PageBanner';
import { EditorialImage } from '../components/ui/EditorialImage';
import { ProgramDetailModal } from '../components/ui/ProgramDetailModal';

interface ProgramPageProps {
  onNavigate: (page: PageRoute) => void;
}

const PROGRAM_FILTERS: ('Semua' | ProgramCategory)[] = [
  'Semua',
  'Halaqah & Pembinaan',
  'Evaluasi & Khataman',
  'Syiar & Pengabdian',
];

export function ProgramPage({ onNavigate }: ProgramPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | ProgramCategory>('Semua');
  const [activeProgram, setActiveProgram] = useState<ProgramItem | null>(null);

  const filteredPrograms = useMemo(() => {
    if (selectedCategory === 'Semua') return PROGRAMS;
    return PROGRAMS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="bg-white">
      <PageBanner
        breadcrumbLabel="Program Unggulan"
        kicker="Pembinaan Al-Qur'an"
        title="Program Unggulan PPTQ Nurul Ummah"
        description="Rangkaian 13 program pendidikan, evaluasi hafalan, dan syiar Al-Qur'an yang diselenggarakan untuk membina kedekatan santri dengan Al-Qur'an serta kepedulian terhadap masyarakat."
        onNavigate={onNavigate}
      />

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        {/* Filter Bar */}
        <div className="flex flex-col gap-4 border-b border-stone-200 pb-8 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Filter kategori program"
            className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1"
          >
            {PROGRAM_FILTERS.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`cursor-pointer whitespace-nowrap shrink-0 rounded-md px-4 py-2 text-xs font-medium transition-colors ${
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
          <p className="text-xs text-stone-500 tabular-nums">
            Menampilkan {filteredPrograms.length} dari {PROGRAMS.length} program
          </p>
        </div>

        {/* Grid Konsisten Seluruh Program */}
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredPrograms.map((program) => (
            <article
              key={program.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-stone-200 bg-white transition-shadow duration-200 hover:shadow-[0_10px_30px_rgba(11,70,49,0.07)]"
            >
              {program.image ? (
                <EditorialImage
                  src={program.image}
                  alt={program.imageAlt || program.name}
                  className="aspect-[4/3] w-full"
                  imgClassName="group-hover:scale-[1.04]"
                />
              ) : (
                <div className="flex aspect-[4/3] w-full flex-col justify-between bg-gradient-to-br from-[#F2F6F3] via-[#F8F6F1] to-[#EFEAE0] p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-3xl font-medium text-[#0B4631]/30 tabular-nums">
                      {program.index}
                    </span>
                    <BookOpen className="h-5 w-5 text-[#9C7A43]/70" strokeWidth={1.5} />
                  </div>
                  <p className="text-xs font-medium text-stone-500">
                    Slot foto dokumentasi · {program.category}
                  </p>
                </div>
              )}

              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs text-stone-500">
                  <span className="font-semibold text-[#9C7A43] tabular-nums">{program.index}</span>
                  <span className="mx-2" aria-hidden="true">
                    ·
                  </span>
                  <span>{program.category}</span>
                </p>

                <h2 className="mt-2 font-serif text-xl font-semibold text-stone-900">
                  {program.name}
                </h2>

                <p className="mt-2.5 text-sm leading-relaxed text-stone-600">
                  {program.shortDescription}
                </p>

                <div className="mt-5 space-y-2 border-t border-stone-100 pt-4 text-xs text-stone-600">
                  <p>
                    <span className="font-semibold text-stone-800">Tujuan utama: </span>
                    {program.objectives[0]}
                  </p>
                  <p>
                    <span className="font-semibold text-stone-800">Mekanisme: </span>
                    {program.mechanism[0]}
                  </p>
                </div>

                <div className="mt-auto pt-5">
                  <button
                    type="button"
                    onClick={() => setActiveProgram(program)}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#0B4631] transition-colors hover:text-[#9C7A43]"
                  >
                    <span>Lihat Detail Lengkap</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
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
