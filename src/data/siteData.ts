import type {
  ActivityHighlight,
  AdmissionScheduleRow,
  AdmissionStage,
  CoreValueItem,
  CurriculumPillar,
  DailyScheduleRow,
  FacilityItem,
  FaqItem,
  FeeRow,
  GalleryItem,
  NewsItem,
  PageRoute,
  ProgramItem,
  SiteConfig,
  StaffProfile,
} from '../types/site';

/**
 * Aset gambar terpusat (dapat diganti dengan URL / path foto dokumentasi asli pesantren).
 */
export const MEDIA_ASSETS = {
  heroPavilion: '/src/assets/images/hero_pesantren_tahfidz_1797820416031.jpg',
  introClassroom: '/src/assets/images/intro_pendidikan_santri_1797820415402.jpg',
  halaqahMosque: '/src/assets/images/halaqah_tahfidz_closeup_1797820417114.jpg',
  halaqahOutdoor: '/src/assets/images/halaqah_alam_terbuka_1797820417713.jpg',
  santriwatiStudy: '/src/assets/images/santriwati_pembelajaran_1797820418607.jpg',
  tasmiHall: '/src/assets/images/tasmi_akbar_auditorium_1797820419031.jpg',
};

/**
 * Konfigurasi utama lembaga — seluruh nilai placeholder mudah diperbarui
 * tanpa mengubah komponen tampilan.
 */
export const SITE_CONFIG: SiteConfig = {
  shortName: 'PPTQ Nurul Ummah',
  fullName: "Pondok Pesantren Tahfidzul Qur'an Nurul Ummah",
  acronym: 'PPTQ',
  logoUrl: null, // Isi dengan path logo resmi, misal: '/images/logo-nurul-ummah.png'
  tagline: "Menumbuhkan Generasi Qur'ani, Berilmu, dan Berakhlak Mulia",
  description:
    "PPTQ Nurul Ummah, lembaga pendidikan Islam yang berkomitmen membina generasi penghafal Al-Qur'an melalui pendidikan, pembiasaan, dan pendampingan yang terarah.",
  contact: {
    address: '[Alamat Lengkap Pesantren — Jalan, Desa/Kelurahan, Kecamatan]',
    cityPlaceholder: '[Kota/Kabupaten, Provinsi, Kode Pos]',
    whatsappDisplay: '[+62 8xx-xxxx-xxxx]',
    whatsappNumber: '', // Isi format internasional tanpa tanda +, contoh: '6281234567890'
    email: '[humas@domain-resmi-pesantren.sch.id]',
    instagramHandle: '[@akunresmi.nurulummah]',
    instagramUrl: '#kontak',
    youtubeHandle: '[Channel Resmi PPTQ Nurul Ummah]',
    youtubeUrl: '#kontak',
    officeHours: '[Hari & Jam Layanan Informasi — misal: Senin–Sabtu, 08.00–16.00 WIB]',
    mapsEmbedUrl: null, // Isi URL iframe Google Maps resmi untuk menampilkan peta aktif
  },
};

export const CORE_VALUES: CoreValueItem[] = [
  {
    index: '01',
    title: "Al-Qur'an sebagai Landasan",
    description:
      "Menempatkan Al-Qur'an sebagai pusat pembelajaran, hafalan, pemahaman, dan pedoman sikap dalam seluruh aktivitas harian santri.",
  },
  {
    index: '02',
    title: 'Ilmu sebagai Bekal Kehidupan',
    description:
      'Memadukan pembinaan tahfidz dengan penguasaan ilmu agama dan wawasan pendidikan yang terstruktur serta berkelanjutan.',
  },
  {
    index: '03',
    title: 'Akhlak sebagai Karakter',
    description:
      'Membentuk adab terhadap Allah, orang tua, guru, sesama santri, dan lingkungan melalui keteladanan serta pembiasaan sehari-hari.',
  },
  {
    index: '04',
    title: 'Kemandirian sebagai Pembiasaan',
    description:
      'Melatih kedisiplinan, tanggung jawab, pengelolaan waktu, dan kesiapan bermasyarakat melalui kehidupan kepesantrenan yang tertib.',
  },
];

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'halaqah-ziyadah',
    index: '01',
    name: 'Halaqah Ziyadah',
    category: 'Halaqah & Pembinaan',
    image: MEDIA_ASSETS.halaqahMosque,
    imageAlt: 'Suasana halaqah setoran hafalan baru santri di dalam masjid',
    shortDescription:
      'Sesi setoran hafalan baru yang dibimbing langsung oleh asatidz dalam kelompok kecil agar bacaan dan hafalan terjaga mutqin.',
    fullDescription:
      'Halaqah Ziyadah merupakan sesi utama penambahan hafalan Al-Qur’an harian santri. Pembelajaran dilaksanakan secara terarah dalam kelompok kecil sehingga setiap santri mendapatkan perhatian, koreksi bacaan, dan evaluasi target hafalan yang terukur.',
    objectives: [
      'Menambah hafalan Al-Qur’an secara bertahap dan terencana sesuai kemampuan santri.',
      'Memastikan ketepatan makharijul huruf, sifat huruf, dan hukum tajwid pada setiap ayat baru.',
      'Membangun konsistensi dan adab belajar bersama pembimbing.',
    ],
    mechanism: [
      'Pembagian kelompok halaqah berdasarkan tingkat kesiapan dan capaian hafalan.',
      'Setoran hafalan baru secara tatap muka di hadapan musyrif/muhaffizh.',
      'Pencatatan perkembangan hafalan dalam buku mutaba’ah santri.',
      '[Penyesuaian teknis jadwal & target per jenjang diisi oleh bagian Tahfidz]',
    ],
    scheduleLabel: 'Rutin Harian · [Jadwal Resmi Placeholder]',
  },
  {
    id: 'halaqah-murojaah',
    index: '02',
    name: "Halaqah Muroja'ah",
    category: 'Halaqah & Pembinaan',
    image: MEDIA_ASSETS.heroPavilion,
    imageAlt: 'Santri mengulang hafalan Al-Qur’an bersama di serambi pesantren',
    shortDescription:
      'Pendampingan pengulangan hafalan lama secara sistematis untuk menjaga kekuatan ingatan dan kelancaran bacaan santri.',
    fullDescription:
      "Halaqah Muroja'ah dirancang khusus untuk memperkuat hafalan yang telah disetorkan sebelumnya. Keseimbangan antara ziyadah dan muroja'ah menjadi kunci agar hafalan santri tetap terjaga dalam jangka panjang.",
    objectives: [
      'Menjaga kelancaran hafalan yang telah dicapai agar tidak mudah terlupakan.',
      'Melatih ketelitian santri dalam menjaga ayat-ayat mutasyabihat.',
      'Menumbuhkan kebiasaan mandiri dalam merawat hafalan setiap hari.',
    ],
    mechanism: [
      'Pengulangan hafalan secara berpasangan maupun langsung di hadapan pembimbing.',
      'Pembagian porsi muroja’ah harian (sabaq, sabqi, dan manzil) sesuai panduan pesantren.',
      'Evaluasi berkala oleh koordinator tahfidz.',
    ],
    scheduleLabel: 'Rutin Harian · [Jadwal Resmi Placeholder]',
  },
  {
    id: 'halaqah-tahsin',
    index: '03',
    name: 'Halaqah Tahsin',
    category: 'Halaqah & Pembinaan',
    image: MEDIA_ASSETS.santriwatiStudy,
    imageAlt: 'Sesi pembelajaran tahsin dan perbaikan bacaan santriwati di ruang belajar',
    shortDescription:
      'Pembinaan kualitas bacaan Al-Qur’an yang berfokus pada ketepatan makhraj, kaidah tajwid, dan kefasihan tilawah.',
    fullDescription:
      'Sebelum dan selama proses menghafal, santri dibimbing melalui Halaqah Tahsin untuk memastikan bacaan Al-Qur’an sesuai dengan kaidah ilmu tajwid yang benar dan tersanad secara bertahap.',
    objectives: [
      'Memperbaiki kesalahan umum dalam pelafalan huruf dan bacaan Al-Qur’an.',
      'Membekali santri dengan pemahaman praktis kaidah tajwid dan waqaf-ibtida.',
      'Membentuk standar bacaan yang tartil dan tenang.',
    ],
    mechanism: [
      'Pemetaan kemampuan baca awal bagi setiap santri baru.',
      'Praktik talaqqi dan musyafahah bersama pengajar tahsin.',
      'Latihan bertahap dari dasar hingga penguasaan kelancaran tilawah.',
    ],
    scheduleLabel: 'Rutin Terjadwal · [Jadwal Resmi Placeholder]',
  },
  {
    id: 'halaqah-tadabbur',
    index: '04',
    name: 'Halaqah Tadabbur',
    category: 'Halaqah & Pembinaan',
    image: MEDIA_ASSETS.introClassroom,
    imageAlt: 'Diskusi pemahaman makna ayat dalam suasana ruang belajar yang tenang',
    shortDescription:
      'Ruang kajian dan perenungan makna ayat Al-Qur’an agar hafalan terhubung erat dengan pemahaman dan pengamalan sehari-hari.',
    fullDescription:
      'Halaqah Tadabbur mengajak santri tidak hanya berhenti pada pelafalan dan hafalan, tetapi juga memahami pesan-pesan utama Al-Qur’an serta relevansinya dengan adab, tanggung jawab, dan kehidupan bermasyarakat.',
    objectives: [
      'Menumbuhkan kedekatan emosional dan spiritual santri dengan ayat-ayat Al-Qur’an.',
      'Melatih santri mengambil pelajaran praktis untuk perbaikan akhlak sehari-hari.',
      'Mengembangkan budaya diskusi ilmiah yang santun dan terarah.',
    ],
    mechanism: [
      'Kajian tematik ayat pilihan yang dibimbing oleh asatidz.',
      'Sesi tanya jawab dan refleksi terstruktur.',
      'Catatan ringkas hikmah yang dapat diterapkan dalam aktivitas kepesantrenan.',
    ],
    scheduleLabel: 'Rutin Pekanan · [Jadwal Resmi Placeholder]',
  },
  {
    id: 'halaqah-alam-terbuka',
    index: '05',
    name: 'Halaqah Alam Terbuka',
    category: 'Halaqah & Pembinaan',
    image: MEDIA_ASSETS.halaqahOutdoor,
    imageAlt: 'Sesi halaqah Al-Qur’an santri di halaman taman hijau pesantren',
    shortDescription:
      'Pembelajaran dan pengulangan Al-Qur’an di ruang terbuka untuk menghadirkan suasana belajar yang segar, tenang, dan menumbuhkan rasa syukur.',
    fullDescription:
      'Halaqah Alam Terbuka menjadi variasi suasana belajar yang menyegarkan kejenuhan rutinitas di dalam kelas maupun asrama, sekaligus mengajak santri mentadabburi tanda-tanda kebesaran Allah di lingkungan sekitar.',
    objectives: [
      'Menjaga semangat dan fokus belajar santri dalam lingkungan yang asri.',
      'Mempererat kebersamaan dan keakraban dalam kelompok halaqah.',
      'Menumbuhkan kepedulian terhadap kebersihan dan kelestarian lingkungan.',
    ],
    mechanism: [
      'Pelaksanaan sesi muroja’ah atau tadabbur di area terbuka yang ditentukan pesantren.',
      'Pendampingan aktif oleh pembimbing masing-masing kelompok.',
      'Penutupan dengan doa bersama dan penertiban kembali area kegiatan.',
    ],
    scheduleLabel: 'Berkala · [Jadwal Resmi Placeholder]',
  },
  {
    id: 'khataman-pekanan',
    index: '06',
    name: 'Khataman Pekanan',
    category: 'Evaluasi & Khataman',
    shortDescription:
      'Pembacaan Al-Qur’an secara kolektif setiap pekan guna menghidupkan suasana Qur’ani di lingkungan pesantren.',
    fullDescription:
      'Khataman Pekanan membiasakan seluruh elemen pesantren untuk terus berinteraksi dengan Al-Qur’an secara rutin serta memupuk kebersamaan dalam doa khatmil Qur’an.',
    objectives: [
      'Menjaga kedekatan harian dan pekanan santri terhadap seluruh juz Al-Qur’an.',
      'Membangun kekhusyukan, kebersamaan, dan tradisi doa bersama di pesantren.',
    ],
    mechanism: [
      'Pembagian bacaan juz secara merata antar santri dan pembimbing.',
      'Pelaksanaan tilawah pada waktu yang telah ditetapkan setiap pekan.',
      'Penutupan dengan doa khatmil Qur’an secara berjamaah.',
    ],
    scheduleLabel: 'Setiap Pekan · [Hari & Waktu Placeholder]',
  },
  {
    id: 'tasmi-pekanan',
    index: '07',
    name: "Tasmi' Pekanan",
    category: 'Evaluasi & Khataman',
    shortDescription:
      'Uji kelancaran hafalan pekanan di hadapan pembimbing dan teman halaqah untuk melatih ketenangan dan ketelitian.',
    fullDescription:
      "Tasmi' Pekanan merupakan sarana evaluasi rutin di mana santri memperdengarkan capaian hafalan dalam satu pekan tanpa melihat mushaf sebagai bentuk pembinaan kualitas hafalan.",
    objectives: [
      'Mengukur ketepatan dan kelancaran hafalan santri secara berkala.',
      'Melatih rasa percaya diri dan kesiapan mental santri saat diuji.',
      'Memberikan umpan balik langsung untuk perbaikan di pekan berikutnya.',
    ],
    mechanism: [
      'Pelaksanaan secara bergiliran dalam kelompok halaqah.',
      'Penyimakan teliti oleh pembimbing dan rekan santri yang ditunjuk.',
      'Pencatatan hasil evaluasi pada lembar perkembangan santri.',
    ],
    scheduleLabel: 'Setiap Pekan · [Hari & Waktu Placeholder]',
  },
  {
    id: 'tasmi-akbar',
    index: '08',
    name: "Tasmi' Akbar",
    category: 'Evaluasi & Khataman',
    image: MEDIA_ASSETS.tasmiHall,
    imageAlt: 'Suasana aula utama pesantren pada kegiatan Tasmi’ Akbar',
    shortDescription:
      'Forum terbuka penyimakan hafalan dalam jumlah juz tertentu sebagai puncak evaluasi dan apresiasi capaian santri.',
    fullDescription:
      "Tasmi' Akbar adalah agenda evaluasi terstruktur dalam skala pesantren yang menghadirkan suasana khidmat. Santri yang telah siap memperdengarkan hafalan secara utuh disimak bersama oleh dewan penguji, santri, dan pihak terkait sesuai ketentuan lembaga.",
    objectives: [
      'Memvalidasi kemantapan hafalan santri dalam jumlah juz tertentu dalam satu majelis.',
      'Memotivasi santri lain untuk menjaga kesungguhan dalam menghafal Al-Qur’an.',
      'Menumbuhkan kesiapan tampil dan mengemban amanah hafalan di ruang publik.',
    ],
    mechanism: [
      'Pendaftaran dan verifikasi kesiapan hafalan oleh bagian Tahfidz.',
      'Pelaksanaan penyimakan terjadwal di aula/masjid utama pesantren.',
      'Evaluasi dan apresiasi pencapaian santri secara resmi oleh pimpinan lembaga.',
    ],
    scheduleLabel: 'Agenda Berkala · [Jadwal Resmi Placeholder]',
  },
  {
    id: 'ngaji-door-to-door',
    index: '09',
    name: 'Ngaji Door to Door',
    category: 'Syiar & Pengabdian',
    shortDescription:
      'Program pengabdian dan syiar Al-Qur’an yang menjangkau masyarakat secara langsung melalui kegiatan belajar mengaji.',
    fullDescription:
      'Melalui program Ngaji Door to Door, santri dan pembimbing hadir mendekat kepada masyarakat untuk menumbuhkan semangat belajar dan membaca Al-Qur’an dalam suasana yang ramah dan kekeluargaan.',
    objectives: [
      'Membiasakan santri peduli dan hadir memberi manfaat bagi masyarakat sekitar.',
      'Melatih keterampilan komunikasi dakwah yang santun dan bersahabat.',
      'Memperluas akses bimbingan belajar Al-Qur’an di lingkungan sekitar.',
    ],
    mechanism: [
      'Pendataan dan koordinasi lokasi bersama tokoh atau warga setempat.',
      'Kunjungan terjadwal tim pendamping dan santri terpilih.',
      'Evaluasi rutin untuk menjaga keberlanjutan manfaat kegiatan.',
    ],
    scheduleLabel: 'Agenda Pengabdian · [Jadwal Resmi Placeholder]',
  },
  {
    id: 'ngaji-on-the-road',
    index: '10',
    name: 'Ngaji On The Road',
    category: 'Syiar & Pengabdian',
    shortDescription:
      'Kegiatan syiar Al-Qur’an di ruang publik yang menumbuhkan budaya cinta Al-Qur’an dengan pendekatan tertib dan menyejukkan.',
    fullDescription:
      'Ngaji On The Road mengajak santri berinteraksi secara positif dengan masyarakat luas melalui kegiatan tilawah dan ajakan kebaikan di ruang publik dengan tetap menjaga ketertiban dan adab Islami.',
    objectives: [
      'Menghadirkan suasana Qur’ani yang positif dan ramah di tengah masyarakat.',
      'Melatih keberanian, kedisiplinan, dan akhlak santri saat berada di ruang publik.',
    ],
    mechanism: [
      'Perencanaan lokasi dan perizinan sesuai ketentuan setempat.',
      'Pendampingan penuh oleh asatidz selama kegiatan berlangsung.',
      'Pelaksanaan secara tertib, ringkas, dan tetap menjaga kebersihan lokasi.',
    ],
    scheduleLabel: 'Agenda Syiar · [Jadwal Resmi Placeholder]',
  },
  {
    id: 'lomba-cerdas-cermat-quran',
    index: '11',
    name: "Lomba Cerdas Cermat Qur'an",
    category: 'Evaluasi & Khataman',
    shortDescription:
      'Ajang edukatif yang mengasah penguasaan ayat, wawasan keislaman, ketangkasan berpikir, serta sportivitas santri.',
    fullDescription:
      "Lomba Cerdas Cermat Qur'an memadukan unsur pembelajaran yang menyenangkan dengan pendalaman hafalan, tajwid, dan pengetahuan Islam guna menumbuhkan semangat belajar yang sehat.",
    objectives: [
      'Menguji wawasan keislaman dan ketajaman ingatan hafalan santri.',
      'Menumbuhkan sportivitas, kerja sama tim, dan kepercayaan diri.',
      'Memperkuat semangat belajar melalui evaluasi yang interaktif.',
    ],
    mechanism: [
      'Pembentukan tim peserta antar kelompok belajar atau kelas.',
      'Penyusunan materi soal oleh tim pengajar sesuai jenjang.',
      'Pelaksanaan babak penyisihan hingga final secara transparan dan edukatif.',
    ],
    scheduleLabel: 'Agenda Event · [Jadwal Resmi Placeholder]',
  },
  {
    id: 'talimul-quro',
    index: '12',
    name: "Ta'limul Quro",
    category: 'Halaqah & Pembinaan',
    shortDescription:
      'Pembinaan khusus seni baca, irama tartil, dan keterampilan tilawah Al-Qur’an bagi santri secara terarah.',
    fullDescription:
      "Ta'limul Quro menjadi wadah pengembangan potensi santri dalam bidang tilawah dan penguasaan adab para pembaca Al-Qur’an dengan bimbingan pengajar yang berkompeten.",
    objectives: [
      'Mengasah keindahan dan ketertiban bacaan Al-Qur’an sesuai kaidah tajwid.',
      'Menanamkan adab dan tanggung jawab seorang qari/qariah.',
      'Mempersiapkan santri untuk berperan aktif dalam kegiatan keagamaan.',
    ],
    mechanism: [
      'Latihan terstruktur mengenai pernapasan, waqaf, dan langgam tilawah yang proporsional.',
      'Evaluasi praktik baca secara berkala bersama pembina.',
      '[Rincian jadwal dan materi lanjutan diisi oleh pengelola program]',
    ],
    scheduleLabel: 'Program Pembinaan · [Jadwal Resmi Placeholder]',
  },
  {
    id: 'tebar-mushaf',
    index: '13',
    name: 'Tebar Mushaf',
    category: 'Syiar & Pengabdian',
    shortDescription:
      'Gerakan penyaluran mushaf Al-Qur’an kepada lembaga, masjid, musala, maupun masyarakat yang membutuhkan.',
    fullDescription:
      'Program Tebar Mushaf merupakan bentuk kontribusi sosial pesantren bersama para dermawan dan masyarakat untuk mendukung tersedianya sarana baca Al-Qur’an yang layak di berbagai titik sasaran.',
    objectives: [
      'Memperluas ketersediaan mushaf Al-Qur’an yang layak bagi masyarakat.',
      'Menumbuhkan kepekaan sosial dan semangat berbagi di kalangan santri.',
      'Menghubungkan dukungan mitra dan donatur secara amanah dan transparan.',
    ],
    mechanism: [
      'Penggalangan dan pendataan kebutuhan mushaf di lokasi penerima.',
      'Penyaluran langsung oleh tim pesantren dengan dokumentasi pelaporan.',
      '[Informasi kerja sama & donasi diisi sesuai kontak resmi lembaga]',
    ],
    scheduleLabel: 'Program Sosial · [Jadwal Resmi Placeholder]',
  },
];

export const ACTIVITY_HIGHLIGHTS: ActivityHighlight[] = [
  {
    id: 'act-1',
    title: 'Halaqah Tahfidz Pagi',
    category: 'Kegiatan Tahfidz',
    image: MEDIA_ASSETS.halaqahMosque,
    imageAlt: 'Santri melaksanakan halaqah tahfidz di masjid pesantren',
    caption: 'Suasana pendampingan hafalan dan muraja’ah terarah di ruang masjid utama.',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'act-2',
    title: 'Pembelajaran Ilmu Agama & Umum',
    category: 'Kegiatan Pembelajaran',
    image: MEDIA_ASSETS.introClassroom,
    imageAlt: 'Pembelajaran interaktif santri bersama tenaga pendidik',
    caption: 'Integrasi pembelajaran akademik dan keislaman dalam ruang kelas yang kondusif.',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'act-3',
    title: 'Pembiasaan & Disiplin Kepesantrenan',
    category: 'Kegiatan Kepesantrenan',
    image: MEDIA_ASSETS.santriwatiStudy,
    imageAlt: 'Aktivitas belajar dan pembiasaan santriwati di ruang baca',
    caption: 'Pembentukan karakter, kedisiplinan, dan budaya belajar mandiri setiap hari.',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'act-4',
    title: 'Penguatan Kepemimpinan & Tasmi’',
    category: 'Kegiatan Leadership',
    image: MEDIA_ASSETS.tasmiHall,
    imageAlt: 'Kegiatan resmi santri di aula utama pesantren',
    caption: 'Melatih keberanian, tanggung jawab, dan kesiapan tampil dalam forum bersama.',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'act-5',
    title: 'Halaqah Taman & Tadabbur Alam',
    category: 'Kegiatan Outdoor',
    image: MEDIA_ASSETS.halaqahOutdoor,
    imageAlt: 'Santri belajar di taman terbuka lingkungan pesantren',
    caption: 'Belajar dan mengulang hafalan di ruang hijau untuk suasana yang segar dan seimbang.',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'act-6',
    title: 'Syiar & Pengabdian Masyarakat',
    category: 'Kegiatan Sosial',
    image: MEDIA_ASSETS.heroPavilion,
    imageAlt: 'Kebersamaan santri dalam persiapan kegiatan syiar dan pengabdian',
    caption: 'Menumbuhkan kepedulian sosial melalui program Tebar Mushaf dan Ngaji Door to Door.',
    aspectClass: 'aspect-[4/3]',
  },
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'news-1',
    slug: 'pelaksanaan-tasmi-pekanan-dan-pembinaan-hafalan',
    title: "Pelaksanaan Tasmi' Pekanan sebagai Sarana Penguatan Hafalan Santri",
    category: 'Program Tahfidz',
    publishedDate: '[Tanggal Publikasi Placeholder]',
    author: 'Tim Redaksi PPTQ Nurul Ummah',
    image: MEDIA_ASSETS.tasmiHall,
    imageAlt: 'Suasana kegiatan Tasmi di aula utama PPTQ Nurul Ummah',
    excerpt:
      "Ringkasan kegiatan evaluasi pekanan hafalan santri yang dilaksanakan secara terarah untuk menjaga kualitas bacaan dan kelancaran hafalan.",
    content: [
      'Paragraf ini merupakan ruang naskah berita resmi yang dapat diperbarui oleh admin atau tim publikasi PPTQ Nurul Ummah. Tuliskan latar belakang kegiatan, waktu pelaksanaan, serta peserta yang terlibat dalam agenda evaluasi hafalan.',
      'Pada bagian isi utama, Anda dapat menjabarkan tujuan diadakannya kegiatan Tasmi’ Pekanan, mekanisme penyimakan oleh dewan asatidz, serta pesan pembinaan yang disampaikan kepada santri agar senantiasa menjaga adab dan konsistensi dalam muroja’ah.',
      'Sebagai penutup, tambahkan dokumentasi capaian yang telah terverifikasi secara faktual serta ajakan kepada wali santri dan masyarakat untuk terus mendukung perkembangan pendidikan Al-Qur’an di pesantren.',
    ],
    isPlaceholderNotice: true,
  },
  {
    id: 'news-2',
    slug: 'suasana-halaqah-alam-terbuka-pesantren',
    title: 'Menyegarkan Semangat Belajar Melalui Halaqah Alam Terbuka',
    category: 'Kegiatan Santri',
    publishedDate: '[Tanggal Publikasi Placeholder]',
    author: 'Tim Redaksi PPTQ Nurul Ummah',
    image: MEDIA_ASSETS.halaqahOutdoor,
    imageAlt: 'Santri mengikuti halaqah di area taman terbuka pesantren',
    excerpt:
      'Kegiatan pembelajaran di ruang terbuka membantu santri menjaga fokus, kebersamaan, dan kecintaan terhadap lingkungan sekitar.',
    content: [
      'Teks ini merupakan draf publikasi placeholder yang siap diganti dengan laporan kegiatan nyata PPTQ Nurul Ummah. Jelaskan tanggal, lokasi kegiatan, serta kelompok halaqah yang berpartisipasi.',
      'Sampaikan bagaimana pergantian suasana belajar dari ruang tertutup ke area hijau mampu menjaga kestabilan semangat menghafal sekaligus melatih kedisiplinan santri dalam menjaga kebersihan fasilitas umum.',
    ],
    isPlaceholderNotice: true,
  },
  {
    id: 'news-3',
    slug: 'informasi-penerimaan-santri-baru-placeholder',
    title: 'Pengumuman Resmi Persiapan Penerimaan Santri Baru (PSB)',
    category: 'Pengumuman',
    publishedDate: '[Tanggal Publikasi Placeholder]',
    author: 'Panitia PSB PPTQ Nurul Ummah',
    image: MEDIA_ASSETS.introClassroom,
    imageAlt: 'Ruang kelas modern PPTQ Nurul Ummah',
    excerpt:
      'Calon wali santri dapat mengakses rincian alur pendaftaran, persyaratan dokumen, dan jadwal gelombang melalui halaman Pendaftaran.',
    content: [
      'Artikel pengumuman ini disiapkan sebagai tempat informasi resmi menjelang dibukanya Penerimaan Santri Baru (PSB) tahun ajaran berjalan. Seluruh jadwal, kuota, dan rincian biaya wajib mengacu pada pengumuman tertulis resmi pesantren.',
      'Untuk memastikan kelancaran komunikasi, cantumkan nomor WhatsApp panitia PSB resmi serta jam layanan konsultasi tatap muka di lingkungan pesantren.',
    ],
    isPlaceholderNotice: true,
  },
  {
    id: 'news-4',
    slug: 'program-syiar-tebar-mushaf-masyarakat',
    title: 'Rangkaian Program Tebar Mushaf dan Syiar Al-Qur’an di Masyarakat',
    category: 'Sosial & Syiar',
    publishedDate: '[Tanggal Publikasi Placeholder]',
    author: 'Bidang Humas & Sosial',
    image: MEDIA_ASSETS.halaqahMosque,
    imageAlt: 'Persiapan mushaf dalam halaqah Al-Qur’an',
    excerpt:
      'Kolaborasi sosial untuk memperluas ketersediaan mushaf Al-Qur’an dan menumbuhkan semangat mengaji di lingkungan sekitar.',
    content: [
      'Bagian ini disediakan untuk laporan dokumentasi program Tebar Mushaf, Ngaji Door to Door, maupun Ngaji On The Road. Masukkan informasi titik lokasi penyaluran dan mitra yang telah bekerja sama setelah data resmi tersedia.',
      'Laporan kegiatan sosial yang rapi dan transparan membantu masyarakat, wali santri, dan calon mitra memahami kontribusi nyata lembaga.',
    ],
    isPlaceholderNotice: true,
  },
  {
    id: 'news-5',
    slug: 'penguatan-tahsin-dan-adab-santriwati',
    title: 'Pendampingan Tahsin Terstruktur bagi Santriwati di Lingkungan Asrama',
    category: 'Pendidikan',
    publishedDate: '[Tanggal Publikasi Placeholder]',
    author: 'Bagian Kurikulum & Tahfidz',
    image: MEDIA_ASSETS.santriwatiStudy,
    imageAlt: 'Santriwati belajar tahsin dan tadabbur di ruang belajar',
    excerpt:
      'Pembinaan kualitas bacaan Al-Qur’an dilaksanakan bertahap agar santriwati memiliki fondasi tajwid yang kokoh sejak dini.',
    content: [
      'Gunakan ruang artikel ini untuk menjelaskan perkembangan kegiatan akademik dan tahsin santriwati, metode evaluasi musyafahah, serta koordinasi antara wali asrama dan pengajar tahfidz.',
      'Seluruh angka capaian maupun rincian kelas dapat ditambahkan setelah terverifikasi oleh bagian pendidikan pesantren.',
    ],
    isPlaceholderNotice: true,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Halaqah Pagi di Serambi Pesantren',
    category: "Halaqah Al-Qur'an",
    type: 'foto',
    image: MEDIA_ASSETS.heroPavilion,
    imageAlt: 'Halaqah pagi santri di serambi pesantren',
    caption: 'Dokumentasi ilustratif — dapat diganti dengan foto asli halaqah pagi PPTQ Nurul Ummah.',
    datePlaceholder: '[Tanggal Dokumentasi]',
    aspectRatio: 'wide',
  },
  {
    id: 'gal-2',
    title: 'Pendampingan Tahfidz Santri Putra',
    category: 'Santri Putra',
    type: 'foto',
    image: MEDIA_ASSETS.halaqahMosque,
    imageAlt: 'Santri putra dalam sesi tahfidz di masjid',
    caption: 'Dokumentasi ilustratif — sesi setoran dan muraja’ah hafalan santri putra.',
    datePlaceholder: '[Tanggal Dokumentasi]',
    aspectRatio: 'landscape',
  },
  {
    id: 'gal-3',
    title: 'Kegiatan Belajar & Tahsin Santriwati',
    category: 'Santriwati',
    type: 'foto',
    image: MEDIA_ASSETS.santriwatiStudy,
    imageAlt: 'Santriwati belajar di ruang kelas',
    caption: 'Dokumentasi ilustratif — aktivitas belajar dan tahsin terarah bagi santriwati.',
    datePlaceholder: '[Tanggal Dokumentasi]',
    aspectRatio: 'landscape',
  },
  {
    id: 'gal-4',
    title: 'Diskusi & Pembelajaran Kelas Terpadu',
    category: 'Kegiatan Pendidikan',
    type: 'foto',
    image: MEDIA_ASSETS.introClassroom,
    imageAlt: 'Pembelajaran terpadu di ruang kelas pesantren',
    caption: 'Dokumentasi ilustratif — kegiatan belajar mengajar bersama tenaga pendidik.',
    datePlaceholder: '[Tanggal Dokumentasi]',
    aspectRatio: 'landscape',
  },
  {
    id: 'gal-5',
    title: "Suasana Tasmi' Akbar & Pertemuan Santri",
    category: 'Event dan Perlombaan',
    type: 'foto',
    image: MEDIA_ASSETS.tasmiHall,
    imageAlt: 'Aula utama saat agenda Tasmi Akbar',
    caption: 'Dokumentasi ilustratif — kegiatan formal dan evaluasi besar di aula utama.',
    datePlaceholder: '[Tanggal Dokumentasi]',
    aspectRatio: 'wide',
  },
  {
    id: 'gal-6',
    title: 'Halaqah Alam Terbuka & Kebersamaan',
    category: 'Kegiatan Kepesantrenan',
    type: 'foto',
    image: MEDIA_ASSETS.halaqahOutdoor,
    imageAlt: 'Halaqah santri di taman hijau pesantren',
    caption: 'Dokumentasi ilustratif — variasi aktivitas kepesantrenan di lingkungan terbuka.',
    datePlaceholder: '[Tanggal Dokumentasi]',
    aspectRatio: 'landscape',
  },
  {
    id: 'gal-7',
    title: 'Profil Video Lingkungan Pesantren',
    category: 'Kegiatan Kepesantrenan',
    type: 'video',
    image: MEDIA_ASSETS.heroPavilion,
    imageAlt: 'Pratinjau video profil pesantren',
    caption: 'Slot video YouTube / dokumentasi resmi profil lingkungan dan keseharian santri.',
    datePlaceholder: '[Tahun / Periode Video]',
    durationLabel: 'Slot Video',
    aspectRatio: 'wide',
  },
  {
    id: 'gal-8',
    title: "Liputan Kegiatan Tasmi' & Perlombaan",
    category: 'Event dan Perlombaan',
    type: 'video',
    image: MEDIA_ASSETS.tasmiHall,
    imageAlt: 'Pratinjau video kegiatan perlombaan dan Tasmi',
    caption: 'Slot video liputan Lomba Cerdas Cermat Qur’an atau Tasmi’ Akbar resmi lembaga.',
    datePlaceholder: '[Tahun / Periode Video]',
    durationLabel: 'Slot Video',
    aspectRatio: 'landscape',
  },
];

export const PROFILE_DATA = {
  historyParagraphs: [
    '[Bagian Sejarah Pesantren — Placeholder] Tuliskan latar belakang berdirinya PPTQ Nurul Ummah secara faktual, mulai dari tahun berdiri, para pendiri, semangat awal perintisan, hingga perkembangan lembaga saat ini.',
    'Sajikan perjalanan perkembangan pendidikan, penambahan jenjang atau unit asrama, serta tonggak penting yang telah dilalui secara runtut agar calon wali santri, alumni, dan masyarakat memperoleh gambaran yang utuh dan terpercaya.',
  ],
  vision:
    '[Visi Resmi PPTQ Nurul Ummah — Placeholder] Masukkan rumusan visi resmi lembaga sebagaimana tercantum dalam dokumen statuta atau pedoman pendidikan pesantren.',
  missions: [
    '[Misi 1 — Placeholder] Menyelenggarakan pendidikan tahfidz dan tahsin Al-Qur’an yang terstruktur dan terbimbing.',
    '[Misi 2 — Placeholder] Membina penguasaan ilmu agama dan wawasan pendidikan yang mendukung kesiapan masa depan santri.',
    '[Misi 3 — Placeholder] Membentuk karakter, adab, dan kemandirian melalui pembiasaan hidup kepesantrenan.',
    '[Misi 4 — Placeholder] Memperluas peran syiar dan pengabdian sosial yang memberi manfaat bagi masyarakat.',
  ],
  educationalGoals: [
    {
      index: '01',
      title: 'Kualitas Hafalan & Bacaan',
      description:
        'Membimbing santri mencapai target hafalan dan kualitas bacaan sesuai kaidah tajwid melalui pendampingan yang konsisten.',
    },
    {
      index: '02',
      title: 'Keseimbangan Ilmu & Adab',
      description:
        'Menyatukan kecerdasan intelektual dengan ketangguhan akhlak dalam interaksi harian di lingkungan asrama dan sekolah.',
    },
    {
      index: '03',
      title: 'Kemandirian & Tanggung Jawab',
      description:
        'Menyiapkan santri agar mampu mengatur waktu, hidup bermasyarakat, dan berkontribusi secara positif setelah lulus.',
    },
    {
      index: '04',
      title: 'Kepedulian Sosial & Syiar',
      description:
        'Menanamkan semangat melayani umat melalui kegiatan pengabdian, dakwah yang santun, dan program sosial pesantren.',
    },
  ],
  cultureItems: [
    'Disiplin waktu dan ketertiban ibadah berjamaah',
    'Penghormatan kepada guru, orang tua, dan sesama santri',
    'Kebersihan, kerapian, dan kepedulian terhadap lingkungan asrama',
    'Budaya membaca, muroja’ah, dan menghargai proses belajar',
    'Komunikasi santun dalam kehidupan sehari-hari',
    'Kebersamaan dan saling membantu dalam kebaikan',
  ],
  mudir: {
    name: '[Nama Lengkap Pimpinan / Mudir Pesantren]',
    role: 'Mudir / Pimpinan PPTQ Nurul Ummah',
    education: '[Latar Belakang Pendidikan Resmi — Placeholder]',
    greeting:
      '[Sambutan atau profil singkat pimpinan pesantren — Placeholder] Tempat ini disiapkan untuk memuat latar belakang pengabdian, arah kebijakan pendidikan, serta pesan resmi pimpinan kepada calon wali santri dan masyarakat.',
  },
  staff: [
    {
      id: 'st-1',
      name: '[Nama Ustadz / Ustadzah 01]',
      role: 'Koordinator Tahfidz & Tahsin',
      specialization: '[Bidang Keilmuan / Sanad — Placeholder]',
      bio: 'Profil singkat tenaga pendidik, tanggung jawab pembinaan, dan pengalaman mengajar dapat diisikan di bagian ini.',
    },
    {
      id: 'st-2',
      name: '[Nama Ustadz / Ustadzah 02]',
      role: 'Pengajar Ilmu Agama & Adab',
      specialization: '[Bidang Keilmuan — Placeholder]',
      bio: 'Profil singkat tenaga pendidik, tanggung jawab mata pelajaran, dan pembinaan santri dapat diperbarui kapan saja.',
    },
    {
      id: 'st-3',
      name: '[Nama Ustadz / Ustadzah 03]',
      role: 'Pembina Asrama & Kepesantrenan',
      specialization: '[Bidang Pembinaan — Placeholder]',
      bio: 'Mendampingi pembiasaan harian, kedisiplinan, dan komunikasi perkembangan santri bersama wali santri.',
    },
    {
      id: 'st-4',
      name: '[Nama Ustadz / Ustadzah 04]',
      role: 'Kepala Bidang Pendidikan / Kurikulum',
      specialization: '[Bidang Pendidikan — Placeholder]',
      bio: 'Mengelola integrasi jadwal tahfidz, pembelajaran kelas, dan evaluasi perkembangan akademik santri.',
    },
  ] as StaffProfile[],
  facilities: [
    {
      id: 'fac-1',
      name: 'Masjid & Pusat Halaqah',
      category: 'Sarana Ibadah & Tahfidz',
      description: '[Deskripsi kapasitas & fasilitas masjid resmi pesantren — Placeholder]',
      image: MEDIA_ASSETS.halaqahMosque,
      imageAlt: 'Interior ruang masjid dan halaqah santri',
    },
    {
      id: 'fac-2',
      name: 'Ruang Kelas & Perpustakaan',
      category: 'Sarana Pendidikan',
      description: '[Deskripsi ruang belajar, koleksi buku, dan fasilitas pendukung — Placeholder]',
      image: MEDIA_ASSETS.introClassroom,
      imageAlt: 'Ruang kelas dan perpustakaan pesantren',
    },
    {
      id: 'fac-3',
      name: 'Aula Kegiatan & Tasmi’',
      category: 'Sarana Pertemuan',
      description: '[Deskripsi aula utama untuk Tasmi’ Akbar, kajian, dan pertemuan wali santri — Placeholder]',
      image: MEDIA_ASSETS.tasmiHall,
      imageAlt: 'Aula utama kegiatan PPTQ Nurul Ummah',
    },
    {
      id: 'fac-4',
      name: 'Area Taman & Halaqah Terbuka',
      category: 'Lingkungan Kampus',
      description: '[Deskripsi ruang hijau dan area belajar terbuka yang aman dan nyaman — Placeholder]',
      image: MEDIA_ASSETS.halaqahOutdoor,
      imageAlt: 'Halaman hijau pesantren untuk halaqah luar ruang',
    },
    {
      id: 'fac-5',
      name: 'Asrama Putra & Putri',
      category: 'Hunian Santri',
      description: '[Deskripsi fasilitas kamar, kebersihan, dan pengawasan musyrif/musyrifah — Placeholder]',
    },
    {
      id: 'fac-6',
      name: 'Sarana Penunjang & Kesehatan',
      category: 'Layanan Santri',
      description: '[Deskripsi ruang makan, layanan kesehatan/UKS, dan area olahraga — Placeholder]',
    },
  ] as FacilityItem[],
};

export const CURRICULUM_PILLARS: CurriculumPillar[] = [
  {
    index: '01',
    title: "Program Tahfidz Al-Qur'an",
    focus: 'Hafalan Terarah & Mutqin',
    description:
      'Pembinaan hafalan Al-Qur’an melalui kombinasi halaqah ziyadah dan muroja’ah harian yang dipantau dengan buku mutaba’ah dan evaluasi berkala.',
    highlights: [
      'Pendampingan kelompok kecil bersama pembimbing tahfidz',
      'Evaluasi rutin melalui Tasmi’ Pekanan dan Tasmi’ Akbar',
      '[Target hafalan per semester/jenjang disesuaikan dengan dokumen kurikulum resmi]',
    ],
  },
  {
    index: '02',
    title: 'Program Tahsin',
    focus: 'Makhraj, Tajwid & Kefasihan',
    description:
      'Penguatan kualitas bacaan sebagai dasar utama sebelum dan selama proses menghafal agar tilawah santri sesuai dengan kaidah yang benar.',
    highlights: [
      'Pemetaan kemampuan baca bagi santri baru',
      'Pembimbingan langsung secara talaqqi dan musyafahah',
      'Pembiasaan tilawah tartil pada setiap kegiatan ibadah dan halaqah',
    ],
  },
  {
    index: '03',
    title: 'Pembelajaran Ilmu Agama',
    focus: 'Fondasi Keislaman',
    description:
      'Pengajaran materi dasar hingga lanjutan ilmu-ilmu keislaman untuk membekali santri dengan pemahaman agama yang lurus dan terukur.',
    highlights: [
      'Materi aqidah, fiqih ibadah, akhlak, sirah, dan bahasa Arab [Daftar kitab/modul Placeholder]',
      'Pendekatan belajar yang mudah dipahami dan relevan bagi usia santri',
      'Terintegrasi dengan kalender pendidikan pesantren',
    ],
  },
  {
    index: '04',
    title: 'Pembinaan Karakter & Akhlak',
    focus: 'Keteladanan & Pembiasaan',
    description:
      'Pendidikan karakter yang berlangsung sepanjang hari di asrama, masjid, dan ruang kelas melalui pengawasan hangat para pembina.',
    highlights: [
      'Pembiasaan adab harian, disiplin waktu, dan ibadah berjamaah',
      'Penguatan kemandirian serta tanggung jawab terhadap lingkungan sekitar',
      'Komunikasi berkala antara pembina asrama dan wali santri',
    ],
  },
];

export const DAILY_SCHEDULE: DailyScheduleRow[] = [
  { time: '03.30 – 04.30', activity: '[Bangun Pagi & Ibadah Malam / Persiapan Subuh]', notes: 'Jadwal Placeholder' },
  { time: '04.30 – 06.00', activity: "[Shalat Subuh Berjamaah & Halaqah Ziyadah]", notes: 'Jadwal Placeholder' },
  { time: '06.00 – 07.15', activity: '[Piket Kebersihan, Sarapan & Persiapan Kelas]', notes: 'Jadwal Placeholder' },
  { time: '07.15 – 12.00', activity: '[Pembelajaran Kelas / Kurikulum Pendidikan]', notes: 'Jadwal Placeholder' },
  { time: '12.00 – 13.30', activity: '[Shalat Dzuhur Berjamaah, Makan Siang & Istirahat]', notes: 'Jadwal Placeholder' },
  { time: '13.30 – 15.15', activity: '[Pembinaan Tahsin / Ilmu Agama / Mandiri]', notes: 'Jadwal Placeholder' },
  { time: '15.15 – 17.00', activity: "[Shalat Ashar & Halaqah Muroja'ah]", notes: 'Jadwal Placeholder' },
  { time: '17.00 – 18.00', activity: '[Aktivitas Sore, Kebersihan Diri & Persiapan Maghrib]', notes: 'Jadwal Placeholder' },
  { time: '18.00 – 19.30', activity: '[Shalat Maghrib, Tilawah / Kajian & Makan Malam]', notes: 'Jadwal Placeholder' },
  { time: '19.30 – 21.00', activity: "[Shalat Isya & Persiapan Hafalan / Belajar Malam]", notes: 'Jadwal Placeholder' },
  { time: '21.00 – 03.30', activity: '[Istirahat Malam di Asrama]', notes: 'Jadwal Placeholder' },
];

export const PERIODIC_ACTIVITIES = {
  weekly: [
    'Khataman Pekanan bersama seluruh santri dan pembimbing',
    "Tasmi' Pekanan untuk evaluasi kelancaran hafalan",
    'Halaqah Tadabbur dan penguatan adab',
    'Kegiatan kebersihan lingkungan bersama dan pengembangan minat santri',
  ],
  monthly: [
    'Evaluasi menyeluruh perkembangan hafalan dan karakter santri',
    'Agenda Halaqah Alam Terbuka sesuai penjadwalan',
    'Pelatihan kepemimpinan, kajian tematik, atau kegiatan sosial masyarakat',
    "Persiapan dan pelaksanaan berkala Tasmi' Akbar / Lomba Cerdas Cermat Qur'an",
  ],
};

export const ADMISSION_INFO = {
  intro:
    'Halaman ini disiapkan sebagai pusat informasi resmi Penerimaan Santri Baru (PSB) PPTQ Nurul Ummah. Seluruh ketentuan kuota, jadwal gelombang, dan rincian biaya yang bertanda placeholder wajib disesuaikan dengan pengumuman tertulis resmi panitia PSB.',
  requirements: [
    '[Persyaratan Usia / Jenjang Pendidikan — Placeholder sesuai ketentuan resmi]',
    'Memiliki niat dan kesiapan mengikuti tata tertib kehidupan asrama dan program tahfidz',
    'Mendapatkan izin dan dukungan penuh dari orang tua / wali santri',
    'Fotokopi Kartu Keluarga (KK) dan Akta Kelahiran [Jumlah lembar Placeholder]',
    'Pas foto terbaru calon santri [Ukuran & latar warna Placeholder]',
    'Dokumen nilai / surat keterangan dari sekolah asal [Jika dipersyaratkan]',
  ],
  stages: [
    {
      step: '01',
      title: 'Konsultasi & Informasi Awal',
      description:
        'Calon wali santri mempelajari profil, sistem pendidikan, serta menghubungi panitia PSB resmi untuk memastikan ketersediaan jadwal.',
    },
    {
      step: '02',
      title: 'Pengisian Formulir Pendaftaran',
      description:
        'Melengkapi biodata calon santri dan orang tua serta mengunggah atau menyerahkan berkas persyaratan sesuai panduan panitia.',
    },
    {
      step: '03',
      title: 'Observasi & Pemetaan Bacaan',
      description:
        "Pelaksanaan tes pemetaan bacaan Al-Qur'an, wawancara calon santri, dan silaturahmi bersama orang tua / wali santri.",
    },
    {
      step: '04',
      title: 'Pengumuman & Daftar Ulang',
      description:
        'Informasi hasil penerimaan disampaikan secara resmi kepada wali santri untuk dilanjutkan ke tahap administrasi dan persiapan masuk asrama.',
    },
  ] as AdmissionStage[],
  schedule: [
    {
      wave: 'Gelombang 1',
      registrationPeriod: '[Tanggal Mulai – Selesai]',
      selectionDate: '[Tanggal Observasi]',
      announcementDate: '[Tanggal Pengumuman]',
    },
    {
      wave: 'Gelombang 2',
      registrationPeriod: '[Tanggal Mulai – Selesai]',
      selectionDate: '[Tanggal Observasi]',
      announcementDate: '[Tanggal Pengumuman]',
    },
  ] as AdmissionScheduleRow[],
  fees: [
    {
      component: 'Biaya Pendaftaran / Seleksi',
      frequency: 'Satu Kali',
      amount: '[Rp Nominal Resmi]',
      notes: 'Mengikuti pengumuman panitia PSB',
    },
    {
      component: 'Dana Pengembangan Pendidikan & Asrama',
      frequency: 'Satu Kali / Masuk',
      amount: '[Rp Nominal Resmi]',
      notes: 'Rincian skema pembayaran tersedia di sekretariat',
    },
    {
      component: 'Infaq Pendidikan Bulanan (SPP & Asrama)',
      frequency: 'Per Bulan',
      amount: '[Rp Nominal Resmi]',
      notes: 'Mencakup program pendidikan & kebutuhan sesuai ketentuan',
    },
    {
      component: 'Seragam, Buku & Perlengkapan Santri',
      frequency: 'Tahunan / Masuk',
      amount: '[Rp Nominal Resmi]',
      notes: 'Rincian daftar barang disampaikan saat daftar ulang',
    },
  ] as FeeRow[],
  faqs: [
    {
      id: 'faq-1',
      question: 'Apakah calon santri yang belum lancar membaca Al-Qur’an tetap dapat mendaftar?',
      answer:
        'Calon santri akan mengikuti pemetaan kemampuan awal pada tahap observasi sehingga pembinaan dapat dimulai sesuai tingkat kesiapan. Ketentuan penerimaan terperinci mengikuti kebijakan resmi panitia PSB.',
    },
    {
      id: 'faq-2',
      question: 'Apakah tersedia kunjungan langsung ke lingkungan pesantren sebelum mendaftar?',
      answer:
        'Ya, calon wali santri dapat membuat janji kunjungan melalui kontak resmi sekretariat atau tombol konsultasi WhatsApp pada jam layanan informasi yang berlaku.',
    },
    {
      id: 'faq-3',
      question: 'Bagaimana pola komunikasi wali santri selama masa pendidikan di asrama?',
      answer:
        'Mekanisme jadwal komunikasi, kunjungan wali santri, dan laporan perkembangan hafalan (mutaba’ah) akan disampaikan secara tertulis dalam buku panduan wali santri saat orientasi awal.',
    },
    {
      id: 'faq-4',
      question: 'Apakah tersedia informasi keringanan biaya atau program beasiswa?',
      answer:
        '[Placeholder Kebijakan Beasiswa] Silakan hubungi langsung sekretariat atau panitia PSB resmi untuk menanyakan ketersediaan dan ketentuan program bantuan pendidikan tahun ajaran berjalan.',
    },
  ] as FaqItem[],
};

export const NAV_ITEMS: { id: PageRoute; label: string; fullLabel: string }[] = [
  { id: 'beranda', label: 'Beranda', fullLabel: 'Beranda' },
  { id: 'profil', label: 'Profil', fullLabel: 'Profil Pesantren' },
  { id: 'pendidikan', label: 'Pendidikan', fullLabel: 'Pendidikan' },
  { id: 'program', label: 'Program', fullLabel: 'Program Unggulan' },
  { id: 'berita', label: 'Berita', fullLabel: 'Berita & Kegiatan' },
  { id: 'galeri', label: 'Galeri', fullLabel: 'Galeri' },
  { id: 'kontak', label: 'Kontak', fullLabel: 'Kontak' },
];
