import { useState } from 'react';
import { ArrowRight, Check, ChevronDown, MessageCircle } from 'lucide-react';
import type { PageRoute } from '../types/site';
import { ADMISSION_INFO, SITE_CONFIG } from '../data/siteData';
import { PageBanner } from '../components/ui/PageBanner';
import { SectionHeading } from '../components/ui/SectionHeading';

interface PendaftaranPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function PendaftaranPage({ onNavigate }: PendaftaranPageProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(ADMISSION_INFO.faqs[0]?.id || null);

  const handleWhatsappConsultation = () => {
    const num = SITE_CONFIG.contact.whatsappNumber.replace(/\D/g, '');
    if (num) {
      const text = encodeURIComponent(
        'Assalamu’alaikum, saya ingin berkonsultasi mengenai Penerimaan Santri Baru (PSB) PPTQ Nurul Ummah.'
      );
      window.location.href = `https://wa.me/${num}?text=${text}`;
    } else {
      onNavigate('kontak');
    }
  };

  return (
    <div className="bg-white">
      <PageBanner
        breadcrumbLabel="Pendaftaran"
        kicker="Penerimaan Santri Baru (PSB)"
        title="Informasi Pendaftaran Santri Baru"
        description={ADMISSION_INFO.intro}
        onNavigate={onNavigate}
      />

      {/* Callout Konsultasi WhatsApp */}
      <section className="mx-auto max-w-7xl px-5 pt-14 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-[#D4E0D8] bg-[#F2F6F3] p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="space-y-1.5">
            <h2 className="font-serif text-xl font-semibold text-[#0B4631] sm:text-2xl">
              Butuh Penjelasan Langsung Mengenai PSB?
            </h2>
            <p className="text-sm text-stone-700">
              Nomor layanan resmi WhatsApp panitia:{' '}
              <span className="font-medium tabular-nums">{SITE_CONFIG.contact.whatsappDisplay}</span>
            </p>
          </div>

          <button
            type="button"
            onClick={handleWhatsappConsultation}
            className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-md bg-[#0B4631] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#115C41]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Konsultasi via WhatsApp</span>
          </button>
        </div>
      </section>

      {/* Tahapan Pendaftaran */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <SectionHeading
          kicker="Alur PSB"
          title="Tahapan Pendaftaran"
          description="Ikuti empat langkah terstruktur berikut untuk mendaftarkan putra atau putri di PPTQ Nurul Ummah."
        />

        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {ADMISSION_INFO.stages.map((stage) => (
            <article key={stage.step} className="space-y-3 border-t border-stone-200 pt-6">
              <span className="font-serif text-2xl font-medium text-[#9C7A43] tabular-nums">
                {stage.step}
              </span>
              <h3 className="font-serif text-xl font-semibold text-stone-900">{stage.title}</h3>
              <p className="text-sm leading-relaxed text-stone-600">{stage.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Persyaratan & Jadwal */}
      <section className="border-y border-[#E4DDD0] bg-[#F8F6F1]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Persyaratan */}
            <div className="space-y-6 lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.14em] text-[#9C7A43] uppercase">
                Dokumen &amp; Ketentuan
              </p>
              <h2 className="font-serif text-3xl font-semibold text-stone-900">
                Persyaratan Calon Santri
              </h2>
              <ul className="space-y-3.5 text-[15px] leading-relaxed text-stone-700">
                {ADMISSION_INFO.requirements.map((req, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#0B4631]" strokeWidth={2} />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Jadwal Pendaftaran */}
            <div className="space-y-6 lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.14em] text-[#9C7A43] uppercase">
                Kalender Seleksi
              </p>
              <h2 className="font-serif text-3xl font-semibold text-stone-900">
                Jadwal Pendaftaran
              </h2>
              <div className="overflow-x-auto rounded-xl border border-[#E4DDD0] bg-white">
                <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E4DDD0] bg-[#FAF9F6] text-xs font-semibold tracking-[0.06em] text-[#0B4631] uppercase">
                      <th className="px-5 py-3.5">Gelombang</th>
                      <th className="px-5 py-3.5">Pendaftaran</th>
                      <th className="px-5 py-3.5">Observasi</th>
                      <th className="px-5 py-3.5">Pengumuman</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {ADMISSION_INFO.schedule.map((row) => (
                      <tr key={row.wave}>
                        <td className="px-5 py-4 font-semibold text-stone-900">{row.wave}</td>
                        <td className="px-5 py-4 text-stone-600 tabular-nums">
                          {row.registrationPeriod}
                        </td>
                        <td className="px-5 py-4 text-stone-600 tabular-nums">
                          {row.selectionDate}
                        </td>
                        <td className="px-5 py-4 text-stone-600 tabular-nums">
                          {row.announcementDate}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-stone-500">
                * Tanggal di atas merupakan placeholder yang perlu diperbarui sesuai jadwal resmi
                panitia PSB PPTQ Nurul Ummah.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Informasi Biaya */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <SectionHeading
          kicker="Transparansi Administrasi"
          title="Informasi Biaya Pendidikan"
          description="Rincian komponen biaya disajikan sebagai template placeholder. Nominal resmi hanya berlaku berdasarkan surat ketetapan tertulis panitia PSB."
        />

        <div className="mt-10 overflow-x-auto rounded-xl border border-stone-200">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-stone-200 bg-[#F8F6F1] text-xs font-semibold tracking-[0.06em] text-[#0B4631] uppercase">
                <th className="px-6 py-4">Komponen Biaya</th>
                <th className="px-6 py-4">Periode</th>
                <th className="px-6 py-4">Nominal</th>
                <th className="px-6 py-4">Keterangan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 bg-white">
              {ADMISSION_INFO.fees.map((fee) => (
                <tr key={fee.component} className="transition-colors hover:bg-[#FAF9F6]">
                  <td className="px-6 py-4 font-medium text-stone-900">{fee.component}</td>
                  <td className="px-6 py-4 text-stone-600">{fee.frequency}</td>
                  <td className="px-6 py-4 font-semibold text-[#0B4631] tabular-nums">
                    {fee.amount}
                  </td>
                  <td className="px-6 py-4 text-xs text-stone-500">{fee.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQ Pendaftaran */}
      <section className="border-t border-[#E4DDD0] bg-[#FAF9F6]">
        <div className="mx-auto max-w-4xl px-5 py-20 sm:px-8 lg:py-24">
          <SectionHeading
            align="center"
            kicker="Tanya Jawab"
            title="Pertanyaan yang Sering Diajukan"
            description="Jawaban ringkas atas beberapa pertanyaan umum calon wali santri."
          />

          <div className="mt-12 divide-y divide-stone-200 border-y border-stone-200 bg-white px-6 sm:px-8">
            {ADMISSION_INFO.faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="font-serif text-lg font-semibold text-stone-900">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#0B4631] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen ? (
                    <p className="pb-6 pr-8 text-[15px] leading-relaxed text-stone-600">
                      {faq.answer}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => onNavigate('kontak')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#0B4631] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#115C41]"
            >
              <span>Kirim Pertanyaan ke Sekretariat</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
