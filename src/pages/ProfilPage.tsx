import { ArrowRight, Check, User } from 'lucide-react';
import type { PageRoute } from '../types/site';
import { CORE_VALUES, MEDIA_ASSETS, PROFILE_DATA } from '../data/siteData';
import { PageBanner } from '../components/ui/PageBanner';
import { SectionHeading } from '../components/ui/SectionHeading';
import { EditorialImage } from '../components/ui/EditorialImage';

interface ProfilPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function ProfilPage({ onNavigate }: ProfilPageProps) {
  return (
    <div className="bg-white">
      <PageBanner
        breadcrumbLabel="Profil Pesantren"
        kicker="Tentang Kami"
        title="Profil PPTQ Nurul Ummah"
        description="Mengenal sejarah, visi dan misi, arah pendidikan, kepemimpinan, tenaga pendidik, serta fasilitas pembelajaran di Pondok Pesantren Tahfidzul Qur'an Nurul Ummah."
        onNavigate={onNavigate}
      />

      {/* 1. Sejarah Berdirinya Pesantren */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-6 lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.14em] text-[#9C7A43] uppercase">
              Sejarah Lembaga
            </p>
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
              Perjalanan &amp; Latar Belakang Berdiri
            </h2>
            <div className="space-y-4 text-[15.5px] leading-relaxed text-stone-600">
              {PROFILE_DATA.historyParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            <p className="rounded-lg border border-[#E4DDD0] bg-[#F8F6F1] px-4 py-3 text-xs leading-relaxed text-stone-600">
              Catatan editorial: Seluruh fakta tahun berdiri, pendiri, dan rekam jejak resmi dapat
              diperbarui pada bagian data terpusat tanpa mengubah tata letak halaman.
            </p>
          </div>

          <div className="lg:col-span-6">
            <EditorialImage
              src={MEDIA_ASSETS.heroPavilion}
              alt="Lingkungan serambi pesantren PPTQ Nurul Ummah"
              className="aspect-[4/3] h-full w-full rounded-xl"
            />
          </div>
        </div>
      </section>

      {/* 2. Visi dan Misi */}
      <section className="border-y border-[#E4DDD0] bg-[#F8F6F1]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.14em] text-[#9C7A43] uppercase">
                Visi Lembaga
              </p>
              <h2 className="font-serif text-3xl font-semibold leading-snug text-stone-900">
                Arah Pandang Jangka Panjang
              </h2>
              <p className="pt-2 font-serif text-xl leading-relaxed text-[#0B4631]">
                {PROFILE_DATA.vision}
              </p>
            </div>

            <div className="lg:col-span-7 lg:border-l lg:border-[#E4DDD0] lg:pl-12">
              <p className="text-xs font-medium tracking-[0.14em] text-[#9C7A43] uppercase">
                Misi Lembaga
              </p>
              <h2 className="mt-4 font-serif text-3xl font-semibold text-stone-900">
                Langkah Pembinaan Utama
              </h2>
              <ol className="mt-8 space-y-5">
                {PROFILE_DATA.missions.map((mission, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-4 border-b border-[#E4DDD0] pb-5 last:border-b-0 last:pb-0"
                  >
                    <span className="font-serif text-xl font-semibold text-[#9C7A43] tabular-nums">
                      0{idx + 1}
                    </span>
                    <p className="text-[15px] leading-relaxed text-stone-700">{mission}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Tujuan Pendidikan */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <SectionHeading
          kicker="Tujuan Pendidikan"
          title="Capaian Pembinaan yang Diharapkan"
          description="Seluruh aktivitas pembelajaran dan kepesantrenan diarahkan untuk membentuk fondasi keilmuan, hafalan, serta kesiapan akhlak santri."
        />

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PROFILE_DATA.educationalGoals.map((goal) => (
            <div key={goal.index} className="space-y-3 border-t border-stone-200 pt-6">
              <span className="text-xs font-semibold text-[#9C7A43] tabular-nums">{goal.index}</span>
              <h3 className="font-serif text-xl font-semibold text-stone-900">{goal.title}</h3>
              <p className="text-sm leading-relaxed text-stone-600">{goal.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Nilai-nilai & Budaya Pesantren */}
      <section className="border-y border-stone-200 bg-[#FAF9F6]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.14em] text-[#9C7A43] uppercase">
                Nilai &amp; Budaya
              </p>
              <h2 className="font-serif text-3xl font-semibold text-stone-900">
                Karakter Kehidupan di Lingkungan Pesantren
              </h2>
              <p className="text-[15px] leading-relaxed text-stone-600">
                Budaya pesantren dibangun dari kebiasaan kecil yang dijaga bersama secara konsisten
                oleh seluruh santri, pengajar, dan pengelola asrama.
              </p>
              <ul className="space-y-3 pt-2 text-sm text-stone-700">
                {PROFILE_DATA.cultureItems.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0B4631]" strokeWidth={2} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {CORE_VALUES.map((val) => (
                <div
                  key={val.index}
                  className="rounded-xl border border-stone-200 bg-white p-6"
                >
                  <span className="font-serif text-xl text-[#9C7A43] tabular-nums">{val.index}</span>
                  <h3 className="mt-3 font-serif text-lg font-semibold text-stone-900">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">{val.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Profil Pimpinan / Mudir */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="grid items-center gap-10 rounded-2xl border border-[#E4DDD0] bg-white p-7 sm:p-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <div className="flex aspect-[4/5] w-full flex-col items-center justify-center rounded-xl border border-dashed border-[#C5A874]/60 bg-[#F8F6F1] p-6 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#0B4631] shadow-sm">
                <User className="h-7 w-7" strokeWidth={1.5} />
              </div>
              <p className="mt-4 text-xs font-medium text-stone-700">Slot Foto Resmi Pimpinan</p>
              <p className="mt-1 text-xs text-stone-500">Rasio potret 4:5</p>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-8">
            <p className="text-xs font-medium tracking-[0.14em] text-[#9C7A43] uppercase">
              Pimpinan Pesantren
            </p>
            <h2 className="font-serif text-2xl font-semibold text-stone-900 sm:text-3xl">
              {PROFILE_DATA.mudir.name}
            </h2>
            <p className="text-sm font-medium text-[#0B4631]">
              {PROFILE_DATA.mudir.role} · {PROFILE_DATA.mudir.education}
            </p>
            <p className="max-w-2xl pt-2 text-[15.5px] leading-relaxed text-stone-600">
              {PROFILE_DATA.mudir.greeting}
            </p>
          </div>
        </div>
      </section>

      {/* 6. Profil Tenaga Pendidik */}
      <section className="border-t border-[#E4DDD0] bg-[#FAF9F6]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
          <SectionHeading
            kicker="Sumber Daya Pendidik"
            title="Tenaga Pendidik & Pembina"
            description="Struktur profil pengajar dan musyrif/musyrifah disiapkan agar mudah diperbarui dengan nama, foto resmi, dan bidang keahlian masing-masing."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROFILE_DATA.staff.map((person) => (
              <article
                key={person.id}
                className="flex flex-col rounded-xl border border-stone-200 bg-white p-6"
              >
                <div className="mb-5 flex aspect-[4/3] w-full flex-col items-center justify-center rounded-lg border border-dashed border-stone-300 bg-[#F8F6F1] text-stone-500">
                  <User className="h-6 w-6 text-[#0B4631]/70" strokeWidth={1.5} />
                  <span className="mt-2 text-[11px]">Slot Foto Pengajar</span>
                </div>
                <h3 className="font-serif text-lg font-semibold text-stone-900">{person.name}</h3>
                <p className="mt-1 text-xs font-medium text-[#0B4631]">{person.role}</p>
                <p className="mt-1 text-xs text-stone-500">{person.specialization}</p>
                <p className="mt-3 text-sm leading-relaxed text-stone-600">{person.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Fasilitas Pesantren */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <SectionHeading
          kicker="Sarana & Prasarana"
          title="Fasilitas Pesantren"
          description="Lingkungan belajar, ibadah, dan hunian yang dirancang untuk mendukung kenyamanan serta fokus pembinaan santri."
        />

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {PROFILE_DATA.facilities.map((fac) => (
            <article key={fac.id} className="flex flex-col">
              {fac.image ? (
                <EditorialImage
                  src={fac.image}
                  alt={fac.imageAlt || fac.name}
                  className="aspect-[4/3] w-full rounded-xl"
                />
              ) : (
                <div className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-xl border border-dashed border-[#C5A874]/60 bg-[#F8F6F1] px-6 text-center">
                  <p className="text-xs font-medium text-[#0B4631]">{fac.category}</p>
                  <p className="mt-1 text-xs text-stone-500">Slot foto dokumentasi asli</p>
                </div>
              )}
              <div className="mt-4 space-y-1.5">
                <p className="text-xs text-[#9C7A43]">{fac.category}</p>
                <h3 className="font-serif text-xl font-semibold text-stone-900">{fac.name}</h3>
                <p className="text-sm leading-relaxed text-stone-600">{fac.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-stone-200 pt-10 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-serif text-2xl font-semibold text-stone-900">
              Ingin Mengenal Sistem Pendidikan Lebih Dekat?
            </h3>
            <p className="mt-1 text-sm text-stone-600">
              Pelajari struktur kurikulum, program tahfidz, serta jadwal harian santri kami.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('pendidikan')}
            className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#0B4631] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#115C41]"
          >
            <span>Lihat Halaman Pendidikan</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
