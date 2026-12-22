import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-50">
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-start justify-center px-5 py-24 sm:px-8">
        <p className="meta">404</p>
        <h1 className="section-title mt-2">Halaman tidak ditemukan</h1>
        <p className="mt-4 max-w-md text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Alamat yang kamu buka tidak tersedia atau sudah dipindahkan.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex min-h-[44px] items-center rounded-md bg-accent-600 px-6 text-sm font-semibold text-white hover:bg-accent-700 dark:bg-accent-400 dark:text-slate-950 dark:hover:bg-accent-300"
        >
          Kembali ke beranda
        </Link>
      </main>
    </div>
  );
}
