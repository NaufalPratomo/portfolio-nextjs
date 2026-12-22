// Fallback content shown when /api/projects is empty or unreachable.
export const initialRealProjects = [
  {
    title: 'Enterprise Operations Dashboard - (PT Doa Suryo Agong)',
    period: 'Mar 2026 - Present',
    description:
      'Dashboard operasional lintas divisi (Finance, HR, Produksi, Logistik, Sales, Management, dan Office). Backend memakai pola hybrid: akses data langsung berbasis policy untuk CRUD ringan, dan API server untuk approval workflow, payroll, reimburse, budget, serta agregasi metrik. Fokus saya ada di backend end-to-end: API modular, otorisasi role, Supabase Auth dan RLS, validasi payload, serta perbaikan bug produksi.',
    image: '/images/projects/suryo_agong.png',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'API Routes', 'RLS', 'Node.js'],
  },
  {
    title: 'AIDA - Advertisement Intelligence & Data Analytics - (PT Utero Kreatif Indonesia)',
    period: 'Januari 2026 - Present',
    description:
      'Sistem monitoring dan analitik billboard untuk deteksi serta perhitungan kendaraan secara real-time. Fokus saya pada perbaikan end-to-end: merapikan tampilan dashboard, memperbaiki logika pemrosesan data, dan melatih ulang model YOLO untuk meningkatkan ketepatan deteksi.',
    image: '/images/projects/aida.png',
    tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'Drizzle ORM', 'MySQL', 'Python', 'YOLO', 'OpenCV', 'MQTT'],
  },
  {
    title: 'Dashboard HR and GA - PT XYZ',
    period: 'Jun 2026',
    description:
      'Aplikasi dashboard HR & GA full-stack untuk perusahaan agribisnis kelapa sawit. Mencatat Hari Kerja Normal Efektif (HKNE) karyawan operasional (Panen, Infield, Rawat), absensi, realisasi anggaran biaya, manajemen aset, dan pengingat jatuh tempo pajak kendaraan operasional.',
    image: '/images/projects/DashboardHRGA.jpg',
    tags: ['Next.js', 'TypeScript', 'Prisma ORM', 'MySQL'],
  },
  {
    title: 'E-Masjid Daarus Sholih Patraland (Masjid Daarus Sholih Patraland)',
    period: 'May 2026',
    description:
      'Sistem informasi masjid dengan halaman publik dan dashboard admin. Menyajikan laporan keuangan, jadwal agenda, serta pengelolaan data operasional harian jemaah secara terbuka.',
    image: '/images/projects/emasjidPatra.png',
    tags: ['Next.js', 'TypeScript', 'MongoDB', 'Tailwind CSS', 'Cloudinary', 'Framer Motion'],
    link: 'https://emasjid-daarus-sholih-patraland.vercel.app/',
  },
  {
    title: 'Djoe Orchid Monitoring System (Djoe Orchid)',
    period: 'April 2026',
    description:
      'Aplikasi inventaris tanaman anggrek untuk mencatat varietas, stok, dan fase penanaman. Dilengkapi pemindaian QR Code agar pencatatan data di lapangan lebih cepat dan sesuai kondisi fisik.',
    image: '/images/projects/djoesOrchid.png',
    tags: ['Next.js 14', 'TypeScript', 'MongoDB', 'Tailwind CSS', 'HTML5-QRCode'],
    link: 'https://djoe-orchid.vercel.app/',
  },
  {
    title: 'CARUBRA Virtual Assistant - (PT Utero Kreatif Indonesia)',
    period: 'Jan 2026 - Mar 2026',
    description:
      'Asisten virtual berbasis suara untuk PT Utero Kreatif Indonesia. Alur mencakup speech-to-text, pemrosesan konteks lewat OpenRouter, dan jawaban suara (text-to-speech) dengan avatar. Dilengkapi guardrails agar jawaban tetap sebatas informasi perusahaan seperti layanan, portofolio, dan kontak.',
    image: '/images/projects/carubra.png',
    tags: ['Next.js', 'React', 'TypeScript', 'OpenRouter API', 'Web Speech API (STT)', 'Python Flask', 'gTTS', 'Tailwind CSS', 'VAD (Silero)'],
  },
  {
    title: 'PALMA ROOTS - (PT Palma Serasih Tbk)',
    period: 'Oct 2025 - Feb 2026',
    description:
      'Sistem operasional perkebunan berbasis web untuk memusatkan pencatatan, monitoring, dan pelaporan. Mencakup data master (lokasi, karyawan, kelompok kerja), transaksi harian lapangan (absensi, panen, pekerjaan, angkut, taksasi), hingga rekap dan verifikasi laporan.',
    image: '/images/projects/palmaroots.png',
    tags: ['MongoDB', 'Express', 'React', 'Node.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    title: 'Dashboard Daily Cost Production Site - (PT XYZ)',
    period: 'Jul 2025 - Agustus 2025',
    description:
      'Dashboard pemantauan biaya produksi harian dan KPI operasional bersama stakeholder PT XYZ di sektor agribisnis kelapa sawit.',
    image: '/images/projects/costsite.png',
    tags: ['PHP', 'MySQL'],
  },
];

export const initialPrivateProjects = [
  {
    title: 'Frugalin.aja',
    period: 'May 2026',
    description:
      'Aplikasi pencatatan keuangan pribadi (PWA) dengan pemindai struk OCR (Tesseract.js dan Gemini 2.5 Flash), batas anggaran bulanan, dan pencatatan bunga bank.',
    image: '/images/projects/frugalin.png',
    tags: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'MongoDB', 'Next-Auth', 'Tesseract.js', 'OpenRouter API', 'PWA'],
    link: 'https://frugalin-aja.vercel.app/',
  },
  {
    title: 'Iqro Quran',
    period: 'Feb 2026 - Mar 2026',
    description:
      'Aplikasi Al-Quran web untuk membaca per surah dan juz, menyimpan bookmark ayat, mencatat progres bacaan harian, mencari ayat, dan mengatur tampilan baca.',
    image: '/images/projects/iqroquran.png',
    tags: ['Next.js', 'React', 'Tailwind CSS', 'Local Storage'],
    link: 'https://iqro-quran-delta.vercel.app/',
  },
  {
    title: 'Match Vibe',
    period: 'Feb 2026 - Mar 2026',
    description:
      'Aplikasi web pencatat skor pertandingan untuk badminton, basket, futsal, tenis, dan tenis meja. Mendukung aturan set, deuce, riwayat set, dan reset pertandingan.',
    image: '/images/projects/matchvibe.png',
    tags: ['Next.js', 'React', 'Tailwind CSS', 'Zustand', 'Framer Motion'],
    link: 'https://match-vibe-six.vercel.app/',
  },
  {
    title: 'Moto Tracker',
    period: 'Feb 2026',
    description:
      'Aplikasi web pencatatan perawatan motor untuk memantau jadwal servis berdasarkan waktu dan kilometer, mengelola beberapa kendaraan, menyimpan riwayat servis, dan ekspor laporan PDF.',
    image: '/images/projects/mototracker.png',
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'NextAuth', 'MongoDB'],
    link: 'https://mototracker.vercel.app/',
  },
  {
    title: 'Attendify',
    period: 'Jan 2026',
    description:
      'Aplikasi pencatat waktu kerja berbasis web dengan check-in/check-out, ringkasan jam kerja, dan logbook aktivitas harian.',
    image: '/images/projects/attendify.png',
    tags: ['Next.js 16', 'React 19', 'Tailwind CSS'],
    link: 'https://attendify-three-sigma.vercel.app/',
  },
  {
    title: 'Deadline Reminder',
    period: 'Nov 2025 - Dec 2025',
    description:
      'Aplikasi pengelola tugas dan tenggat waktu dengan pengingat otomatis via email, pengelompokan prioritas, dan autentikasi pengguna.',
    image: '/images/projects/deadlinereminderapp.png',
    tags: ['Next.js', 'MongoDB', 'TailwindCSS'],
    link: 'https://deadline-reminder-app.vercel.app/',
  },
  {
    title: 'WeatherAI Classification System',
    period: 'Oct 2025 - Dec 2025',
    description:
      'Aplikasi mobile Flutter untuk klasifikasi kondisi cuaca dari foto langit menggunakan model visi komputer.',
    image: '/images/projects/weather.png',
    tags: ['Flutter', 'AI', 'Machine Learning'],
  },
  {
    title: 'TALENTI',
    period: 'May 2025 - Oct 2025',
    description:
      'Sistem informasi berbasis web untuk pencatatan, validasi, dan publikasi prestasi mahasiswa Jurusan Teknologi Informasi.',
    image: '/images/projects/talenti.png',
    tags: ['Laravel', 'MySQL'],
  },
  {
    title: 'SIBETA',
    period: 'Dec 2024 - Jan 2025',
    description:
      'Sistem Informasi Bebas Tanggungan Tugas Akhir untuk pengelolaan data tanggungan mahasiswa di Politeknik Negeri Malang.',
    image: '/images/projects/sibeta.png',
    tags: ['Laravel', 'MySQL'],
  },
];
