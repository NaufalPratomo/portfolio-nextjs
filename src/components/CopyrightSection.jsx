"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import Reveal from './Reveal';
import CopyrightModal from './CopyrightModal';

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

export default function CopyrightSection() {
  const [items, setItems] = useState(initialCopyrights);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const [activeModalItem, setActiveModalItem] = useState(null);
  const [modalPage, setModalPage] = useState('cert');
  const triggerRef = useRef(null);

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
          setItems(data.data.filter((item) => item.featured !== false));
        }
      })
      .catch(() => setFailed(true))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const openModal = (item, page, triggerEl) => {
    triggerRef.current = triggerEl || null;
    setActiveModalItem(item);
    setModalPage(page);
  };

  const closeModal = useCallback(() => setActiveModalItem(null), []);

  return (
    <section
      id="copyright"
      className="border-t border-slate-200 px-5 py-20 sm:px-8 md:py-28 dark:border-slate-800"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="section-title">Hak Cipta &amp; HKI</h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-700 dark:text-slate-300">
                Surat Pencatatan Ciptaan resmi dari Kementerian Hukum dan HAM Republik Indonesia / Ditjen
                Kekayaan Intelektual.
              </p>
            </div>

            <Link
              href="/copyright"
              className="inline-flex min-h-[44px] w-fit items-center rounded-md border border-slate-500 px-5 text-sm font-medium text-slate-900 hover:border-accent-600 hover:text-accent-700 dark:border-slate-400 dark:text-slate-100 dark:hover:border-accent-400 dark:hover:text-accent-400"
            >
              Buka arsip HKI
            </Link>
          </div>
        </Reveal>

        {loading && (
          <p role="status" className="mt-6 text-sm text-slate-600 dark:text-slate-400">
            Memperbarui data HKI...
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

        {items.length === 0 ? (
          <p className="mt-10 border-t border-slate-200 pt-8 text-slate-600 dark:border-slate-800 dark:text-slate-400">
            Belum ada dokumen HKI unggulan yang ditampilkan.
          </p>
        ) : (
          <div className="mt-10 md:mt-14">
            {items.map((item, index) => {
              const creatorsList = Array.isArray(item.creators)
                ? item.creators
                : typeof item.creators === 'string'
                  ? item.creators.split(',').map((c) => c.trim())
                  : [];

              return (
                <Reveal key={item._id || item.title || index}>
                  <article className="grid items-start gap-8 border-t border-slate-200 py-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14 dark:border-slate-800">
                    <div>
                      <button
                        type="button"
                        onClick={(e) => openModal(item, 'cert', e.currentTarget)}
                        aria-label={`Perbesar sertifikat ${item.title}`}
                        className="relative block aspect-[3/4] w-full max-w-sm cursor-zoom-in overflow-hidden rounded-md border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900"
                      >
                        <Image
                          src={getImageSrc(item.certificateImage)}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 384px, 100vw"
                          className="object-cover object-top"
                        />
                      </button>

                      <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-1">
                        <button
                          type="button"
                          onClick={(e) => openModal(item, 'cert', e.currentTarget)}
                          className="inline-flex min-h-[44px] items-center text-sm font-medium text-accent-700 underline underline-offset-4 hover:text-accent-800 dark:text-accent-400 dark:hover:text-accent-300"
                        >
                          Perbesar sertifikat
                        </button>
                        {item.attachmentImage && (
                          <button
                            type="button"
                            onClick={(e) => openModal(item, 'attachment', e.currentTarget)}
                            className="inline-flex min-h-[44px] items-center text-sm font-medium text-slate-700 underline underline-offset-4 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-50"
                          >
                            Lihat lampiran pencipta (hal. 2)
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="max-w-2xl">
                      <p className="meta">
                        {[
                          item.type || 'Program Komputer',
                          item.registrationNumber ? `No. ${item.registrationNumber}` : null,
                          item.date,
                        ]
                          .filter(Boolean)
                          .join(' / ')}
                      </p>

                      <h3 className="mt-2 font-display text-2xl leading-tight text-slate-900 md:text-3xl dark:text-slate-50">
                        {item.title}
                      </h3>

                      <p className="mt-4 leading-relaxed text-slate-700 dark:text-slate-300">
                        {item.description}
                      </p>

                      <dl className="mt-6 border-t border-slate-200 dark:border-slate-800">
                        {item.holder && (
                          <div className="grid gap-1 border-b border-slate-200 py-3 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6 dark:border-slate-800">
                            <dt className="meta pt-0.5">Pemegang</dt>
                            <dd className="text-sm font-medium text-slate-900 dark:text-slate-100">
                              {item.holder}
                            </dd>
                          </div>
                        )}
                        {creatorsList.length > 0 && (
                          <div className="grid gap-1 border-b border-slate-200 py-3 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6 dark:border-slate-800">
                            <dt className="meta pt-0.5">Pencipta</dt>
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
                                    {cIdx < creatorsList.length - 1 && ', '}
                                  </span>
                                );
                              })}
                            </dd>
                          </div>
                        )}
                      </dl>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>

      <CopyrightModal
        item={activeModalItem}
        page={modalPage}
        onPageChange={setModalPage}
        onClose={closeModal}
        triggerRef={triggerRef}
        getImageSrc={getImageSrc}
      />
    </section>
  );
}
