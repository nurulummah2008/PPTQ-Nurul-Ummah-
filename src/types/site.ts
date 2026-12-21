export type PageRoute =
  | 'beranda'
  | 'profil'
  | 'pendidikan'
  | 'program'
  | 'berita'
  | 'galeri'
  | 'pendaftaran'
  | 'kontak';

export interface SiteConfig {
  shortName: string;
  fullName: string;
  acronym: string;
  logoUrl: string | null;
  tagline: string;
  description: string;
  contact: {
    address: string;
    cityPlaceholder: string;
    whatsappDisplay: string;
    whatsappNumber: string;
    email: string;
    instagramHandle: string;
    instagramUrl: string;
    youtubeHandle: string;
    youtubeUrl: string;
    officeHours: string;
    mapsEmbedUrl: string | null;
  };
}

export interface CoreValueItem {
  index: string;
  title: string;
  description: string;
}

export type ProgramCategory =
  | 'Halaqah & Pembinaan'
  | 'Evaluasi & Khataman'
  | 'Syiar & Pengabdian';

export interface ProgramItem {
  id: string;
  index: string;
  name: string;
  category: ProgramCategory;
  image?: string;
  imageAlt?: string;
  shortDescription: string;
  fullDescription: string;
  objectives: string[];
  mechanism: string[];
  scheduleLabel: string;
}

export type ActivityCategory =
  | 'Kegiatan Tahfidz'
  | 'Kegiatan Pembelajaran'
  | 'Kegiatan Kepesantrenan'
  | 'Kegiatan Leadership'
  | 'Kegiatan Sosial'
  | 'Kegiatan Outdoor';

export interface ActivityHighlight {
  id: string;
  title: string;
  category: ActivityCategory;
  image?: string;
  imageAlt?: string;
  caption: string;
  aspectClass?: string;
}

export type NewsCategory =
  | 'Kegiatan Santri'
  | 'Program Tahfidz'
  | 'Pengumuman'
  | 'Sosial & Syiar'
  | 'Pendidikan';

export interface NewsItem {
  id: string;
  slug: string;
  title: string;
  category: NewsCategory;
  publishedDate: string;
  author: string;
  image?: string;
  imageAlt?: string;
  excerpt: string;
  content: string[];
  isPlaceholderNotice?: boolean;
}

export type GalleryCategory =
  | 'Santri Putra'
  | 'Santriwati'
  | "Halaqah Al-Qur'an"
  | 'Kegiatan Pendidikan'
  | 'Kegiatan Kepesantrenan'
  | 'Event dan Perlombaan';

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  type: 'foto' | 'video';
  image?: string;
  imageAlt?: string;
  caption: string;
  datePlaceholder: string;
  durationLabel?: string;
  aspectRatio: 'landscape' | 'square' | 'wide';
}

export interface StaffProfile {
  id: string;
  name: string;
  role: string;
  specialization: string;
  bio: string;
}

export interface FacilityItem {
  id: string;
  name: string;
  category: string;
  description: string;
  image?: string;
  imageAlt?: string;
}

export interface CurriculumPillar {
  index: string;
  title: string;
  focus: string;
  description: string;
  highlights: string[];
}

export interface DailyScheduleRow {
  time: string;
  activity: string;
  notes: string;
}

export interface AdmissionStage {
  step: string;
  title: string;
  description: string;
}

export interface AdmissionScheduleRow {
  wave: string;
  registrationPeriod: string;
  selectionDate: string;
  announcementDate: string;
}

export interface FeeRow {
  component: string;
  frequency: string;
  amount: string;
  notes: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
