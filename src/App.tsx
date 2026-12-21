/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import type { NewsItem, PageRoute } from './types/site';
import { NEWS_ITEMS } from './data/siteData';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { ProfilPage } from './pages/ProfilPage';
import { PendidikanPage } from './pages/PendidikanPage';
import { ProgramPage } from './pages/ProgramPage';
import { BeritaPage } from './pages/BeritaPage';
import { GaleriPage } from './pages/GaleriPage';
import { PendaftaranPage } from './pages/PendaftaranPage';
import { KontakPage } from './pages/KontakPage';

const VALID_ROUTES: PageRoute[] = [
  'beranda',
  'profil',
  'pendidikan',
  'program',
  'berita',
  'galeri',
  'pendaftaran',
  'kontak',
];

function parseHash(): { page: PageRoute; article: NewsItem | null } {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) return { page: 'beranda', article: null };

  const [segment, slug] = raw.split('/');
  if (segment === 'berita' && slug) {
    const found = NEWS_ITEMS.find((item) => item.slug === slug) || null;
    return { page: 'berita', article: found };
  }

  if (VALID_ROUTES.includes(segment as PageRoute)) {
    return { page: segment as PageRoute, article: null };
  }

  return { page: 'beranda', article: null };
}

export default function App() {
  const initial = typeof window !== 'undefined' ? parseHash() : { page: 'beranda' as PageRoute, article: null };
  const [currentPage, setCurrentPage] = useState<PageRoute>(initial.page);
  const [selectedArticle, setSelectedArticle] = useState<NewsItem | null>(initial.article);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHash();
      setCurrentPage(next.page);
      setSelectedArticle(next.article);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageRoute) => {
    setCurrentPage(page);
    setSelectedArticle(null);
    window.location.hash = page === 'beranda' ? '' : `#${page}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenNews = (article: NewsItem) => {
    setCurrentPage('berita');
    setSelectedArticle(article);
    window.location.hash = `#berita/${article.slug}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectArticle = (article: NewsItem | null) => {
    setSelectedArticle(article);
    window.location.hash = article ? `#berita/${article.slug}` : '#berita';
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-stone-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-[#0B4631] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Lewati ke konten utama
      </a>

      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      <main id="main-content" className="flex-1">
        {currentPage === 'beranda' ? (
          <HomePage onNavigate={handleNavigate} onOpenNews={handleOpenNews} />
        ) : null}
        {currentPage === 'profil' ? <ProfilPage onNavigate={handleNavigate} /> : null}
        {currentPage === 'pendidikan' ? <PendidikanPage onNavigate={handleNavigate} /> : null}
        {currentPage === 'program' ? <ProgramPage onNavigate={handleNavigate} /> : null}
        {currentPage === 'berita' ? (
          <BeritaPage
            selectedArticle={selectedArticle}
            onSelectArticle={handleSelectArticle}
            onNavigate={handleNavigate}
          />
        ) : null}
        {currentPage === 'galeri' ? <GaleriPage onNavigate={handleNavigate} /> : null}
        {currentPage === 'pendaftaran' ? <PendaftaranPage onNavigate={handleNavigate} /> : null}
        {currentPage === 'kontak' ? <KontakPage onNavigate={handleNavigate} /> : null}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
