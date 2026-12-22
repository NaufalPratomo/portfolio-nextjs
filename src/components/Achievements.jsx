"use client";

import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import Reveal from './Reveal';
import ProjectLightbox from './ProjectLightbox';

const initialAchievements = [
  {
    title: 'Lomba Web Development Nasional - Technofest',
    description: 'Peserta kompetisi pengembangan web tingkat nasional Technofest.',
    image: '/images/lomba/technofest.png',
    date: '2026',
  },
  {
    title: 'Explor[AI]tion',
    description: 'Peserta kompetisi Explor[AI]tion.',
    image: '/images/lomba/Explor[AI]tion.png',
    date: '2025',
  },
  {
    title: '4C National Competition',
    description: 'Peserta 4C National Competition.',
    image: '/images/lomba/4C.png',
    date: '2024',
  },
];

const getImageSrc = (src) => {
  if (!src) return '/images/lomba/technofest.png';
  if (src.startsWith('http://') || src.startsWith('https://') || src.startsWith('/')) {
    return src;
  }
  if (src.startsWith('z0/')) {
    return `https://res.cloudinary.com/dmy6ugxz0/${src.replace(/^z0\//, '')}`;
  }
  return `https://res.cloudinary.com/${src}`;
};

export default function Achievements() {
  const [achievements, setAchievements] = useState(initialAchievements);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const [preview, setPreview] = useState(null);
  const closePreview = useCallback(() => setPreview(null), []);

  const load = useCallback(() => {
    setLoading(true);
    setFailed(false);
    fetch('/api/achievements')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (data.success && Array.isArray(data.data) && data.data.length > 0) {
          setAchievements(data.data);
        }
      })
      .catch(() => setFailed(true))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <section
      id="achievements"
      className="border-t border-slate-200 px-5 py-20 sm:px-8 md:py-28 dark:border-slate-800"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="section-title">Penghargaan &amp; Kompetisi</h2>
          <p className="mt-4 max-w-xl text-lg text-slate-700 dark:text-slate-300">
            Sertifikat partisipasi dan kompetisi bidang teknologi. Pilih gambar untuk melihat ukuran penuh.
          </p>
        </Reveal>

        {loading && (
          <p role="status" className="mt-6 text-sm text-slate-600 dark:text-slate-400">
            Memperbarui daftar penghargaan...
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

        {achievements.length === 0 ? (
          <p className="mt-10 border-t border-slate-200 pt-8 text-slate-600 dark:border-slate-800 dark:text-slate-400">
            Belum ada data penghargaan yang ditampilkan.
          </p>
        ) : (
          <ul className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 md:mt-14">
            {achievements.map((item) => (
              <li key={`${item.title}-${item.date}`} className="flex flex-col border-t border-slate-200 pt-6 dark:border-slate-800">
                <Reveal className="flex h-full flex-col">
                  <button
                    type="button"
                    onClick={(e) =>
                      setPreview({
                        src: getImageSrc(item.image),
                        alt: `Sertifikat ${item.title}`,
                        trigger: e.currentTarget,
                      })
                    }
                    aria-label={`Perbesar sertifikat ${item.title}`}
                    className="relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-md border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <Image
                      src={getImageSrc(item.image)}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 340px, (min-width: 640px) 46vw, 100vw"
                      className="object-cover object-center"
                    />
                  </button>

                  <p className="meta mt-4">{item.date}</p>
                  <h3 className="mt-1 text-lg font-semibold leading-snug text-slate-900 dark:text-slate-50">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {item.description}
                  </p>

                  <div className="mt-auto pt-2">
                    <button
                      type="button"
                      onClick={(e) =>
                        setPreview({
                          src: getImageSrc(item.image),
                          alt: `Sertifikat ${item.title}`,
                          trigger: e.currentTarget,
                        })
                      }
                      className="inline-flex min-h-[44px] items-center text-sm font-medium text-accent-700 underline underline-offset-4 hover:text-accent-800 dark:text-accent-400 dark:hover:text-accent-300"
                    >
                      Perbesar sertifikat
                    </button>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        )}
      </div>

      <ProjectLightbox preview={preview} onClose={closePreview} />
    </section>
  );
}
