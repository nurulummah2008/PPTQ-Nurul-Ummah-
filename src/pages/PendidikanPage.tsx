import { ArrowRight, Check } from 'lucide-react';
import type { PageRoute } from '../types/site';
import {
  CURRICULUM_PILLARS,
  DAILY_SCHEDULE,
  MEDIA_ASSETS,
  PERIODIC_ACTIVITIES,
} from '../data/siteData';
import { PageBanner } from '../components/ui/PageBanner';
import { SectionHeading } from '../components/ui/SectionHeading';
import { EditorialImage } from '../components/ui/EditorialImage';

interface PendidikanPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function PendidikanPage({ onNavigate }: PendidikanPageProps) {
  return (
    <div className="bg-white">
      <PageBanner
        breadcrumbLabel="Pendidikan"
        kicker="Sistem Pembelajaran"
        title="Kurikulum & Pembinaan Pendidikan"
        description="Struktur pendidikan terpadu yang menggabungkan tahfidz, tahsin, ilmu agama, serta pembinaan karakter dan akhlak dalam keseharian santri."
        onNavigate={onNavigate}
      />

      {/* Kurikulum Overview */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col justify-center space-y-5 lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.14em] text-[#9C7A43] uppercase">
              Kurikulum Terpadu
            </p>
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
              Pendekatan Terarah bagi Penghafal Al-Qur'an
            </h2>
            <p className="text-[15.5px] leading-relaxed text-stone-600">
              Pendidikan di PPTQ Nurul Ummah dirancang agar mudah dipahami oleh calon wali santri
              maupun peserta didik. Alokasi waktu belajar disusun seimbang antara hafalan Al-Qur'an,
              perbaikan bacaan, pendalaman ilmu agama, serta istirahat dan kemandirian asrama.
            </p>
            <p className="text-[15.5px] leading-relaxed text-stone-600">
              Rincian mata pelajaran, standar kelulusan, serta daftar kitab rujukan resmi dapat
              disesuaikan secara langsung oleh bagian kurikulum pada berkas data lembaga.
            </p>
          </div>
          <div className="lg:col-span-6">
            <EditorialImage
              src={MEDIA_ASSETS.santriwatiStudy}
              alt="Proses pembelajaran terpadu santri di ruang belajar"
              className="aspect-[4/3] h-full w-full rounded-xl"
            />
          </div>
        </div>
      </section>

      {/* 4 Pilar Utama (Tahfidz, Tahsin, Ilmu Agama, Karakter & Akhlak) */}
      <section className="border-y border-[#E4DDD0] bg-[#F8F6F1]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
          <SectionHeading
            kicker="Pilar Pendidikan"
            title="Empat Fokus Pembinaan Utama"
            description="Setiap pilar berjalan beriringan agar perkembangan hafalan santri selalu ditopang oleh bacaan yang benar, ilmu yang lurus, dan adab yang baik."
          />

          <div className="mt-12 grid gap-7 md:grid-cols-2">
            {CURRICULUM_PILLARS.map((pillar) => (
              <article
                key={pillar.index}
                className="flex flex-col rounded-xl border border-[#E4DDD0] bg-white p-7 sm:p-9"
              >
                <div className="flex items-center justify-between border-b border-stone-100 pb-4">
                  <span className="font-serif text-2xl font-medium text-[#9C7A43] tabular-nums">
                    {pillar.index}
                  </span>
                  <span className="text-xs font-medium text-stone-500">{pillar.focus}</span>
                </div>
                <h3 className="mt-5 font-serif text-2xl font-semibold text-stone-900">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-stone-600">
                  {pillar.description}
                </p>
                <ul className="mt-6 space-y-2.5 text-sm text-stone-700">
                  {pillar.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0B4631]" strokeWidth={2} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Kegiatan Harian Santri */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <SectionHeading
          kicker="Ritme Keseharian"
          title="Kegiatan Harian Santri"
          description="Gambaran kerangka aktivitas harian santri di asrama dan kelas. Waktu terperinci bertanda placeholder dapat disesuaikan dengan jadwal resmi yang berlaku."
        />

        <div className="mt-10 overflow-x-auto rounded-xl border border-stone-200">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-stone-200 bg-[#F8F6F1] text-xs font-semibold tracking-[0.08em] text-[#0B4631] uppercase">
                <th className="px-6 py-4">Waktu (WIB)</th>
                <th className="px-6 py-4">Aktivitas</th>
                <th className="px-6 py-4">Keterangan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 bg-white">
              {DAILY_SCHEDULE.map((row, idx) => (
                <tr key={idx} className="transition-colors hover:bg-[#FAF9F6]">
                  <td className="px-6 py-4 font-medium whitespace-nowrap text-[#0B4631] tabular-nums">
                    {row.time}
                  </td>
                  <td className="px-6 py-4 font-medium text-stone-900">{row.activity}</td>
                  <td className="px-6 py-4 text-xs text-stone-500">{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Kegiatan Mingguan & Bulanan */}
      <section className="border-t border-[#E4DDD0] bg-[#FAF9F6]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="rounded-xl border border-stone-200 bg-white p-8">
              <p className="text-xs font-medium tracking-[0.14em] text-[#9C7A43] uppercase">
                Agenda Rutin
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-stone-900">
                Kegiatan Mingguan
              </h2>
              <ul className="mt-6 space-y-4 text-[15px] leading-relaxed text-stone-700">
                {PERIODIC_ACTIVITIES.weekly.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 border-b border-stone-100 pb-4 last:border-b-0 last:pb-0">
                    <span className="mt-0.5 text-xs font-semibold text-[#9C7A43] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-stone-200 bg-white p-8">
              <p className="text-xs font-medium tracking-[0.14em] text-[#9C7A43] uppercase">
                Agenda Berkala
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-stone-900">
                Kegiatan Bulanan &amp; Insidental
              </h2>
              <ul className="mt-6 space-y-4 text-[15px] leading-relaxed text-stone-700">
                {PERIODIC_ACTIVITIES.monthly.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 border-b border-stone-100 pb-4 last:border-b-0 last:pb-0">
                    <span className="mt-0.5 text-xs font-semibold text-[#9C7A43] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-stone-200 pt-10 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-stone-900">
                Jelajahi 13 Program Unggulan Kami
              </h3>
              <p className="mt-1 text-sm text-stone-600">
                Lihat rincian tujuan dan mekanisme pelaksanaan setiap program Al-Qur'an.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('program')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#0B4631] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#115C41]"
            >
              <span>Lihat Program Unggulan</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
