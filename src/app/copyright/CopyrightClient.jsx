"use client";

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import CopyrightModal from '@/components/CopyrightModal';

const initialCopyrights = [
  {
    _id: 'default-aida',
    title: 'AIDA V2: Sistem Reklame Cerdas Terintegrasi',
    type: 'Program Komputer',
    registrationNumber: '001417127',
    applicationNumber: 'EC002026143438',
    date: '14 Agustus 2026',
    holder: 'Politeknik Negeri Malang',
    creators: [
      'Muhammad Afif Hendrawan',
      'Pramana Yoga Saputra',
      'Triana Fatmawati',
      'Sofyan Noor Arief',
      'Armand Maulana Andika Putra',
      'Innama Maesa Putri',
      'Muhammad Naufal Pratomo',
      'Aril Ibbet Ardana Putra',
    ],
    description:
      'Sistem Reklame Cerdas Terintegrasi yang dilindungi oleh Undang-Undang Nomor 28 Tahun 2014 tentang Hak Cipta dengan jangka waktu pelindungan 50 (lima puluh) tahun sejak Ciptaan pertama kali diumumkan.',
    certificateImage: '/images/copyright/aida-v2-cert.png',
    attachmentImage: '/images/copyright/aida-v2-creators.png',
    featured: true,
  },
];

const getImageSrc = (src, page = 1) => {
  if (!src) return '/images/copyright/aida-v2-cert.png';
  if (typeof src === 'string' && src.toLowerCase().endsWith('.pdf') && src.includes('res.cloudinary.com')) {
    return src.replace(/\/upload\/(?:v\d+\/)?/, (match) => `${match}pg_${page}/`).replace(/\.pdf$/, '.png');
  }
  if (src.startsWith('http://') || src.startsWith('https://') || src.startsWith('/')) {
    return src;
  }
  if (src.startsWith('z0/')) {
    return `https://res.cloudinary.com/dmy6ugxz0/${src.replace(/^z0\//, '')}`;
  }
  return `https://res.cloudinary.com/${src}`;
};

export default function CopyrightClient() {
  const [items, setItems] = useState(initialCopyrights);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeModalItem, setActiveModalItem] = useState(null);
  const [modalPage, setModalPage] = useState('cert');
  const [dark, setDark] = useState(false);
  const triggerRef = useRef(null);

  useEffect(() => {
    const sync = () => setDark(document.documentElement.classList.contains('dark'));
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light');
    } catch (e) {
      // Private mode: theme choice will not persist.
    }
  };

  const load = useCallback(() => {
    setLoading(true);
    setFailed(false);
    fetch('/api/copyrights')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (data?.success && Array.isArray(data.data) && data.data.length > 0) {
          setItems(data.data);
        }
      })
      .catch(() => setFailed(true))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const categories = ['Semua', ...Array.from(new Set(items.map((item) => item.type).filter(Boolean)))];

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredItems = items.filter((item) => {
    const matchesCategory = selectedCategory === 'Semua' || item.type === selectedCategory;
    const matchesSearch =
      normalizedQuery === '' ||
      item.title?.toLowerCase().includes(normalizedQuery) ||
      item.registrationNumber?.toLowerCase().includes(normalizedQuery) ||
      (Array.isArray(item.creators) &&
        item.creators.some((c) => c.toLowerCase().includes(normalizedQuery))) ||
      (typeof item.creators === 'string' && item.creators.toLowerCase().includes(normalizedQuery));
    return matchesCategory && matchesSearch;
  });

  const openModal = (item, page, triggerEl) => {
    triggerRef.current = triggerEl || null;
    setActiveModalItem(item);
    setModalPage(page);
  };

  const closeModal = useCallback(() => setActiveModalItem(null), []);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-slate-50/95 dark:border-slate-800 dark:bg-slate-950/95">
        <nav
          aria-label="Navigasi arsip HKI"
          className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-2 sm:px-8"
        >
          <Link
            href="/#copyright"
            className="inline-flex min-h-[44px] items-center text-sm font-medium text-slate-800 underline underline-offset-4 decoration-slate-400 hover:decoration-accent-600 dark:text-slate-100 dark:hover:decoration-accent-400"
          >
            Kembali ke beranda
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="hidden min-h-[44px] items-center font-display text-lg tracking-tight text-slate-900 sm:inline-flex dark:text-slate-50"
            >
              Naufal Pratomo
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={dark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md text-slate-700 hover:bg-slate-200/60 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {dark ? (
                  <>
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                  </>
                ) : (
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                )}
              </svg>
            </button>
          </div>
        </nav>
      </header>

      <main id="main-content" className="mx-auto w-full max-w-6xl flex-1 px-5 py-12 sm:px-8 md:py-20">
        <div className="max-w-3xl">
          <h1 className="font-display text-3xl leading-[1.08] tracking-tight text-slate-900 sm:text-5xl dark:text-slate-50">
            Hak Kekayaan Intelektual
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-700 md:text-lg dark:text-slate-300">
            Arsip Surat Pencatatan Ciptaan yang diterbitkan oleh Direktorat Jenderal Kekayaan Intelektual
            (DJKI), dilindungi Undang-Undang Nomor 28 Tahun 2014 tentang Hak Cipta.
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-5 border-y border-slate-200 py-5 md:flex-row md:items-end md:justify-between dark:border-slate-800">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori HKI">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={selectedCategory === cat}
                className={`inline-flex min-h-[44px] items-center rounded-md border px-4 text-sm font-medium ${
                  selectedCategory === cat
                    ? 'border-accent-600 bg-accent-600 text-white dark:border-accent-400 dark:bg-accent-400 dark:text-slate-950'
                    : 'border-slate-500 bg-transparent text-slate-800 hover:border-accent-600 dark:border-slate-400 dark:text-slate-200 dark:hover:border-accent-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="w-full md:w-80">
            <label
              htmlFor="copyright-search"
              className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              Cari judul, nomor pencatatan, atau nama
            </label>
            <input
              id="copyright-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Contoh: AIDA atau 001417127"
              className="min-h-[44px] w-full rounded-md border border-slate-500 bg-slate-50 px-3 text-sm text-slate-900 placeholder:text-slate-600 dark:border-slate-400 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400"
            />
          </div>
        </div>

        {loading && (
          <p role="status" className="mt-6 text-sm text-slate-600 dark:text-slate-400">
            Memuat daftar dokumen HKI...
          </p>
        )}

        {failed && (
          <p role="status" className="mt-6 text-sm text-slate-700 dark:text-slate-300">
            Data terbaru gagal dimuat, jadi yang tampil adalah versi tersimpan.{' '}
            <button
              type="button"
              onClick={load}
              className="min-h-[44px] font-medium text-accent-700 underline underline-offset-4 hover:text-accent-800 dark:text-accent-400 dark:hover:text-accent-300"
            >
              Muat ulang
            </button>
          </p>
        )}

        {filteredItems.length === 0 ? (
          <div className="border-b border-slate-200 py-14 dark:border-slate-800">
            <h2 className="font-display text-2xl text-slate-900 dark:text-slate-50">
              Tidak ada dokumen yang cocok
            </h2>
            <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
              Tidak ditemukan hasil untuk filter atau kata kunci saat ini.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Semua');
                setSearchQuery('');
              }}
              className="mt-4 inline-flex min-h-[44px] items-center rounded-md border border-slate-500 px-4 text-sm font-medium text-slate-900 hover:border-accent-600 dark:border-slate-400 dark:text-slate-100 dark:hover:border-accent-400"
            >
              Reset filter
            </button>
          </div>
        ) : (
          <div>
            {filteredItems.map((item, index) => {
              const creatorsList = Array.isArray(item.creators)
                ? item.creators
                : typeof item.creators === 'string'
                  ? item.creators.split(',').map((c) => c.trim())
                  : [];

              return (
                <article
                  key={item._id || item.title || index}
                  className="grid items-start gap-8 border-b border-slate-200 py-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14 dark:border-slate-800"
                >
                  <div className="space-y-6">
                    <div>
                      <p className="meta mb-2">Halaman 1: Surat Pencatatan Ciptaan</p>
                      <button
                        type="button"
                        onClick={(e) => openModal(item, 'cert', e.currentTarget)}
                        aria-label={`Perbesar sertifikat ${item.title}`}
                        className="relative block aspect-[3/4] w-full max-w-md cursor-zoom-in overflow-hidden rounded-md border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900"
                      >
                        <Image
                          src={getImageSrc(item.certificateImage)}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 448px, 100vw"
                          className="object-cover object-top"
                        />
                      </button>
                    </div>

                    {item.attachmentImage && (
                      <div>
                        <p className="meta mb-2">Halaman 2: Lampiran Daftar Pencipta</p>
                        <button
                          type="button"
                          onClick={(e) => openModal(item, 'attachment', e.currentTarget)}
                          aria-label={`Perbesar lampiran pencipta ${item.title}`}
                          className="relative block aspect-[4/3] w-full max-w-md cursor-zoom-in overflow-hidden rounded-md border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900"
                        >
                          <Image
                            src={getImageSrc(item.attachmentImage)}
                            alt=""
                            fill
                            sizes="(min-width: 1024px) 448px, 100vw"
                            className="object-cover object-top"
                          />
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="max-w-2xl">
                    <p className="meta">
                      {[
                        item.type || 'Program Komputer',
                        item.registrationNumber ? `No. ${item.registrationNumber}` : null,
                        item.applicationNumber ? `Permohonan ${item.applicationNumber}` : null,
                      ]
                        .filter(Boolean)
                        .join(' / ')}
                    </p>

                    <h2 className="mt-2 font-display text-2xl leading-tight text-slate-900 sm:text-3xl dark:text-slate-50">
                      {item.title}
                    </h2>

                    <p className="mt-4 leading-relaxed text-slate-700 dark:text-slate-300">
                      {item.description}
                    </p>

                    <dl className="mt-6 border-t border-slate-200 dark:border-slate-800">
                      {item.holder && (
                        <div className="grid gap-1 border-b border-slate-200 py-3 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-6 dark:border-slate-800">
                          <dt className="meta pt-0.5">Pemegang hak cipta</dt>
                          <dd className="text-sm font-medium text-slate-900 dark:text-slate-100">
                            {item.holder}
                          </dd>
                        </div>
                      )}
                      {item.date && (
                        <div className="grid gap-1 border-b border-slate-200 py-3 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-6 dark:border-slate-800">
                          <dt className="meta pt-0.5">Tanggal diumumkan</dt>
                          <dd className="text-sm font-medium text-slate-900 dark:text-slate-100">
                            {item.date}
                          </dd>
                        </div>
                      )}
                      <div className="grid gap-1 border-b border-slate-200 py-3 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-6 dark:border-slate-800">
                        <dt className="meta pt-0.5">Masa perlindungan</dt>
                        <dd className="text-sm font-medium text-slate-900 dark:text-slate-100">
                          50 tahun sejak pertama kali diumumkan
                        </dd>
                      </div>
                      {creatorsList.length > 0 && (
                        <div className="grid gap-1 border-b border-slate-200 py-3 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-6 dark:border-slate-800">
                          <dt className="meta pt-0.5">Daftar pencipta</dt>
                          <dd className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                            {creatorsList.map((creator, cIdx) => {
                              const isUser = creator.toLowerCase().includes('naufal');
                              return (
                                <span key={`${creator}-${cIdx}`}>
                                  {isUser ? (
                                    <strong className="font-semibold text-accent-700 dark:text-accent-400">
                                      {creator}
                                    </strong>
                                  ) : (
                                    creator
                                  )}
                                  {cIdx < creatorsList.length - 1 ? ', ' : ''}
                                </span>
                              );
                            })}
                          </dd>
                        </div>
                      )}
                    </dl>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={(e) => openModal(item, 'cert', e.currentTarget)}
                        className="inline-flex min-h-[44px] items-center rounded-md bg-accent-600 px-5 text-sm font-semibold text-white hover:bg-accent-700 dark:bg-accent-400 dark:text-slate-950 dark:hover:bg-accent-300"
                      >
                        Buka sertifikat penuh
                      </button>
                      {item.attachmentImage && (
                        <button
                          type="button"
                          onClick={(e) => openModal(item, 'attachment', e.currentTarget)}
                          className="inline-flex min-h-[44px] items-center rounded-md border border-slate-500 px-5 text-sm font-medium text-slate-900 hover:border-accent-600 dark:border-slate-400 dark:text-slate-100 dark:hover:border-accent-400"
                        >
                          Buka lampiran pencipta
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      <footer className="border-t border-slate-200 px-5 py-8 sm:px-8 dark:border-slate-800">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <Link
            href="/#copyright"
            className="inline-flex min-h-[44px] items-center text-sm font-medium text-slate-700 underline underline-offset-4 hover:text-accent-700 dark:text-slate-300 dark:hover:text-accent-400"
          >
            Kembali ke beranda portofolio
          </Link>
          <p className="meta">Muhammad Naufal Pratomo</p>
        </div>
      </footer>

      <CopyrightModal
        item={activeModalItem}
        page={modalPage}
        onPageChange={setModalPage}
        onClose={closeModal}
        triggerRef={triggerRef}
        getImageSrc={getImageSrc}
      />
    </div>
  );
}
