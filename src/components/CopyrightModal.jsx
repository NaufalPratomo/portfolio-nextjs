"use client";
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

const isPdfFile = (url) => typeof url === 'string' && url.toLowerCase().includes('.pdf');

// Accessible document dialog with Tab focus trapping, Escape to close, focus restoration,
// and clear loading/error feedback while certificates or attachments load.
export default function CopyrightModal({ item, page, onPageChange, onClose, triggerRef, getImageSrc }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const scrollRef = useRef(null);
  const [status, setStatus] = useState('loading');
  const [retryKey, setRetryKey] = useState(0);

  const isPdf = item ? isPdfFile(item.certificateImage) : false;
  const activeSrc = item
    ? page === 'attachment' && item.attachmentImage
      ? item.attachmentImage
      : item.certificateImage
    : '';
  const resolvedSrc = item && !isPdf ? getImageSrc(activeSrc, page === 'attachment' ? 2 : 1) : '';
  const pageLabel = page === 'attachment' ? 'Lampiran pencipta' : 'Sertifikat';

  useEffect(() => {
    if (!item) return;
    setStatus('loading');
    setRetryKey(0);
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [item, resolvedSrc, isPdf]);

  useEffect(() => {
    if (!item) return;
    const trigger = triggerRef?.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
      trigger?.focus?.();
    };
  }, [item, onClose, triggerRef]);

  if (!item) return null;

  const loadingText = isPdf
    ? 'Memuat dokumen PDF...'
    : page === 'attachment'
      ? 'Memuat lampiran pencipta...'
      : 'Memuat sertifikat...';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Pratinjau dokumen ${item.title}`}
      data-lenis-prevent
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 p-3 sm:p-6"
    >
      <div
        ref={dialogRef}
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className="flex h-[90vh] max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-md border border-slate-700 bg-slate-900 text-slate-50"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700 bg-slate-950 px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold sm:text-base">{item.title}</p>
            {item.registrationNumber && (
              <p className="font-mono text-xs text-slate-300">No. {item.registrationNumber}</p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isPdf ? (
              <a
                href={item.certificateImage}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center rounded-md bg-accent-600 px-4 text-xs font-semibold text-white hover:bg-accent-700 sm:text-sm"
              >
                Buka PDF<span className="sr-only"> (tab baru)</span>
              </a>
            ) : item.attachmentImage ? (
              <div className="inline-flex rounded-md border border-slate-700 bg-slate-900 p-0.5" role="group" aria-label="Pilih halaman dokumen">
                <button
                  type="button"
                  onClick={() => onPageChange('cert')}
                  aria-pressed={page === 'cert'}
                  className={`inline-flex min-h-[44px] items-center rounded-sm px-3 text-xs font-medium sm:text-sm ${
                    page === 'cert'
                      ? 'bg-accent-400 text-slate-950'
                      : 'text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  Hal. 1: Sertifikat
                </button>
                <button
                  type="button"
                  onClick={() => onPageChange('attachment')}
                  aria-pressed={page === 'attachment'}
                  className={`inline-flex min-h-[44px] items-center rounded-sm px-3 text-xs font-medium sm:text-sm ${
                    page === 'attachment'
                      ? 'bg-accent-400 text-slate-950'
                      : 'text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  Hal. 2: Pencipta
                </button>
              </div>
            ) : null}

            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center rounded-md border border-slate-400 px-4 text-sm font-medium text-slate-50 hover:border-accent-400 hover:text-accent-400"
            >
              Tutup
            </button>
          </div>
        </div>

        <div className="relative min-h-0 flex-1 bg-slate-950">
          {status === 'loading' && (
            <div
              role="status"
              aria-live="polite"
              className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-slate-950 px-4 text-center text-slate-100"
            >
              <span
                aria-hidden="true"
                className="h-9 w-9 rounded-full border-2 border-slate-600 border-t-accent-400 motion-safe:animate-spin"
              />
              <span className="text-sm font-medium">{loadingText}</span>
            </div>
          )}

          {status === 'error' && (
            <div
              role="alert"
              className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 bg-slate-950 px-4 text-center text-slate-100"
            >
              <p className="text-sm">Gambar dokumen gagal dimuat.</p>
              <button
                type="button"
                onClick={() => {
                  setStatus('loading');
                  setRetryKey((k) => k + 1);
                }}
                className="inline-flex min-h-[44px] items-center rounded-md border border-slate-400 px-4 text-sm font-medium text-slate-50 hover:border-accent-400 hover:text-accent-400"
              >
                Muat ulang
              </button>
            </div>
          )}

          <div ref={scrollRef} className="h-full overflow-y-auto p-3 sm:p-5" data-lenis-prevent>
            {isPdf ? (
              <iframe
                key={`${item.certificateImage}-${retryKey}`}
                src={`${item.certificateImage}#toolbar=1&navpanes=1`}
                onLoad={() => setStatus('loaded')}
                onError={() => setStatus('error')}
                className={`aspect-[3/4] min-h-[75vh] w-full rounded-md border-0 bg-white ${
                  status === 'loaded' ? 'opacity-100' : 'opacity-0'
                }`}
                title={`Dokumen PDF ${item.title}`}
              />
            ) : (
              <div className="relative mx-auto aspect-[3/4] w-full max-w-3xl">
                <Image
                  key={`${resolvedSrc}-${retryKey}`}
                  src={resolvedSrc}
                  alt={`${item.title}, ${pageLabel}`}
                  fill
                  sizes="(min-width: 1024px) 768px, 100vw"
                  className={`object-contain transition-opacity duration-200 ${
                    status === 'loaded' ? 'opacity-100' : 'opacity-0'
                  }`}
                  onLoad={() => setStatus('loaded')}
                  onError={() => setStatus('error')}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
