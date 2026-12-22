"use client";
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

// Only one focusable control lives inside (plus retry on error), so Tab stays trapped in the dialog.
export default function ProjectLightbox({ preview, onClose }) {
  const closeRef = useRef(null);
  const dialogRef = useRef(null);
  const [status, setStatus] = useState('loading');
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    if (!preview) return;
    setStatus('loading');
    setRetryKey(0);
  }, [preview]);

  useEffect(() => {
    if (!preview) return;
    const trigger = preview.trigger;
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
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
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
  }, [preview, onClose]);

  if (!preview) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={preview.alt}
      data-lenis-prevent
      onClick={onClose}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/90 p-4 sm:p-8"
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 z-10 inline-flex min-h-[44px] items-center rounded-md bg-slate-50 px-4 text-sm font-medium text-slate-900 hover:bg-white"
      >
        Tutup
      </button>

      <div className="relative h-full w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
        {status === 'loading' && (
          <div
            role="status"
            aria-live="polite"
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-slate-200"
          >
            <span
              aria-hidden="true"
              className="h-8 w-8 rounded-full border-2 border-slate-600 border-t-accent-400 motion-safe:animate-spin"
            />
            <span className="text-sm">Memuat gambar...</span>
          </div>
        )}

        {status === 'error' && (
          <div
            role="alert"
            className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center text-slate-200"
          >
            <p className="text-sm">Gambar gagal dimuat.</p>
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

        <Image
          key={`${preview.src}-${retryKey}`}
          src={preview.src}
          alt={preview.alt}
          fill
          sizes="100vw"
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={`object-contain transition-opacity duration-200 ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>
    </div>
  );
}
