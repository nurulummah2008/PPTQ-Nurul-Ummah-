import { FormEvent, useState } from 'react';
import { CheckCircle2, Clock, Instagram, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import type { PageRoute } from '../types/site';
import { SITE_CONFIG } from '../data/siteData';
import { PageBanner } from '../components/ui/PageBanner';

interface KontakPageProps {
  onNavigate: (page: PageRoute) => void;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  senderRole: string;
  message: string;
}

export function KontakPage({ onNavigate }: KontakPageProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    senderRole: 'Calon Wali Santri',
    message: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) {
      setError('Mohon lengkapi nama lengkap dan isi pesan terlebih dahulu.');
      return;
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Format alamat email belum sesuai.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <div className="bg-white">
      <PageBanner
        breadcrumbLabel="Kontak"
        kicker="Hubungi Kami"
        title="Kontak & Lokasi Pesantren"
        description="Silakan hubungi sekretariat PPTQ Nurul Ummah untuk informasi pendaftaran, kunjungan pesantren, maupun kerja sama lembaga. Data kontak bertanda placeholder dapat diperbarui sebelum publikasi."
        onNavigate={onNavigate}
      />

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-12">
          {/* Kolom Informasi Kontak */}
          <div className="space-y-8 lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#9C7A43] uppercase">
                Informasi Resmi
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-stone-900">
                Saluran Komunikasi
              </h2>
            </div>

            <div className="divide-y divide-stone-200 border-y border-stone-200 text-sm">
              <div className="flex items-start gap-4 py-5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0B4631]" strokeWidth={1.6} />
                <div>
                  <h3 className="font-semibold text-stone-900">Alamat Pesantren</h3>
                  <p className="mt-1 leading-relaxed text-stone-600">
                    {SITE_CONFIG.contact.address}
                    <br />
                    {SITE_CONFIG.contact.cityPlaceholder}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0B4631]" strokeWidth={1.6} />
                <div>
                  <h3 className="font-semibold text-stone-900">WhatsApp Resmi</h3>
                  <p className="mt-1 text-stone-600 tabular-nums">
                    {SITE_CONFIG.contact.whatsappDisplay}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#0B4631]" strokeWidth={1.6} />
                <div>
                  <h3 className="font-semibold text-stone-900">Email Lembaga</h3>
                  <p className="mt-1 break-all text-stone-600">{SITE_CONFIG.contact.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0B4631]" strokeWidth={1.6} />
                <div>
                  <h3 className="font-semibold text-stone-900">Jam Layanan Informasi</h3>
                  <p className="mt-1 text-stone-600">{SITE_CONFIG.contact.officeHours}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <Instagram className="mt-0.5 h-5 w-5 shrink-0 text-[#0B4631]" strokeWidth={1.6} />
                <div>
                  <h3 className="font-semibold text-stone-900">Instagram</h3>
                  <p className="mt-1 text-stone-600">{SITE_CONFIG.contact.instagramHandle}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <Youtube className="mt-0.5 h-5 w-5 shrink-0 text-[#0B4631]" strokeWidth={1.6} />
                <div>
                  <h3 className="font-semibold text-stone-900">YouTube</h3>
                  <p className="mt-1 text-stone-600">{SITE_CONFIG.contact.youtubeHandle}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Kolom Formulir Pesan */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E4DDD0] bg-[#FAF9F6] p-7 sm:p-10">
              <h2 className="font-serif text-2xl font-semibold text-stone-900 sm:text-3xl">
                Kirim Pesan
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                Sampaikan pertanyaan seputar pendaftaran, kunjungan, informasi santri, atau kerja
                sama lembaga melalui formulir berikut.
              </p>

              {submitted ? (
                <div className="mt-8 rounded-xl border border-[#D4E0D8] bg-white p-7 text-center animate-fade-in-soft">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F2F6F3] text-[#0B4631]">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-stone-900">
                    Pesan Anda Telah Dicatat
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-stone-600">
                    Terima kasih, {form.name}. Formulir ini siap dihubungkan dengan email/backend
                    resmi pesantren saat publikasi agar pesan masuk langsung ke sekretariat.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        name: '',
                        email: '',
                        phone: '',
                        senderRole: 'Calon Wali Santri',
                        message: '',
                      });
                    }}
                    className="mt-6 cursor-pointer rounded-md border border-[#0B4631] px-5 py-2.5 text-xs font-semibold text-[#0B4631] transition-colors hover:bg-[#0B4631] hover:text-white"
                  >
                    Kirim Pesan Lainnya
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="text-xs font-medium text-stone-700">
                        Nama Lengkap <span className="text-[#9C7A43]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Masukkan nama lengkap"
                        className="w-full rounded-md border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#0B4631] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-role" className="text-xs font-medium text-stone-700">
                        Keperluan / Pengirim
                      </label>
                      <select
                        id="contact-role"
                        value={form.senderRole}
                        onChange={(e) => setForm({ ...form, senderRole: e.target.value })}
                        className="w-full rounded-md border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#0B4631] focus:outline-none"
                      >
                        <option value="Calon Wali Santri">Calon Wali Santri</option>
                        <option value="Wali Santri">Wali Santri</option>
                        <option value="Alumni / Masyarakat Umum">Alumni / Masyarakat Umum</option>
                        <option value="Calon Mitra / Kerja Sama">Calon Mitra / Kerja Sama</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-email" className="text-xs font-medium text-stone-700">
                        Alamat Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="nama@email.com"
                        className="w-full rounded-md border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#0B4631] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-phone" className="text-xs font-medium text-stone-700">
                        Nomor WhatsApp
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="08xx-xxxx-xxxx"
                        className="w-full rounded-md border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 tabular-nums focus:border-[#0B4631] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-message" className="text-xs font-medium text-stone-700">
                      Isi Pesan <span className="text-[#9C7A43]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tuliskan pertanyaan atau keperluan Anda..."
                      className="w-full rounded-md border border-stone-300 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-stone-900 placeholder:text-stone-400 focus:border-[#0B4631] focus:outline-none"
                    />
                  </div>

                  {error ? (
                    <p role="alert" className="text-xs font-medium text-red-700">
                      {error}
                    </p>
                  ) : null}

                  <button
                    type="submit"
                    className="w-full cursor-pointer rounded-md bg-[#0B4631] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#115C41] sm:w-auto"
                  >
                    Kirim Pesan
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Slot Google Maps */}
        <div className="mt-16 overflow-hidden rounded-2xl border border-[#E4DDD0]">
          {SITE_CONFIG.contact.mapsEmbedUrl ? (
            <iframe
              title="Lokasi PPTQ Nurul Ummah di Google Maps"
              src={SITE_CONFIG.contact.mapsEmbedUrl}
              className="h-[380px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          ) : (
            <div className="flex h-[320px] flex-col items-center justify-center bg-gradient-to-br from-[#F2F6F3] via-[#F8F6F1] to-[#EFEAE0] px-6 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D4E0D8] bg-white text-[#0B4631]">
                <MapPin className="h-5 w-5" strokeWidth={1.6} />
              </div>
              <h3 className="mt-4 font-serif text-xl font-semibold text-stone-900">
                Peta Lokasi Google Maps
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-stone-600">
                Slot peta siap diaktifkan dengan memasukkan tautan embed resmi Google Maps pada
                pengaturan <span className="font-medium text-stone-800">SITE_CONFIG.contact.mapsEmbedUrl</span>.
              </p>
              <p className="mt-2 text-xs text-stone-500">
                {SITE_CONFIG.contact.address} · {SITE_CONFIG.contact.cityPlaceholder}
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
