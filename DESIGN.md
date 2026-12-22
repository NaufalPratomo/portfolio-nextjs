# DESIGN.md

Dokumen arah desain untuk portofolio Muhammad Naufal Pratomo.

## Identitas & Audiens

- **Jenis halaman:** Portofolio personal full-stack developer (`lang="id"`).
- **Audiens:** Rekruter teknis, klien perusahaan/instansi, dan kolaborator proyek.
- **Nada suara:** Tenang, konkret, dan langsung pada fakta proyek. Hindari buzzword promosi tanpa bukti.

## Dials

`Dial: ENERGY 2 / RHYTHM 2 / MOTION 1`

- **ENERGY 2 (Balanced):** Cukup ekspresif lewat tipografi serif `Fraunces` dan satu aksen terakota, tanpa glow, blur kaca, atau gradasi dekoratif.
- **RHYTHM 2 (Consistent with breaks):** Mayoritas section duduk di atas kertas datar dengan garis batas tipis (`border-t`), diselingi jeda permukaan (`bg-slate-100` pada Keahlian, `bg-slate-900` pada Kontak/footer) dan variasi komposisi (featured zigzag, daftar 2 kolom, timeline, baris editorial).
- **MOTION 1 (Restrained):** Masuk halus satu kali di hero (`rise`) dan reveal ringan saat scroll (`useReducedMotion()` dihormati), tanpa loop tanpa henti.

## Palet Warna

- **Base netral hangat (paper / ink):** `slate-50` (`#FAF8F4`) untuk latar terang, `slate-950` (`#14130F`) untuk latar gelap, dengan tangga netral hangat sampai `slate-900` (`#1D1C17`).
- **Aksen tunggal (terakota):** `accent-600` (`#B8420F`) / `accent-700` (`#983510`) di mode terang, dan `accent-400` (`#F08A5D`) di mode gelap. Dipakai hemat hanya untuk CTA utama, tautan aktif, dan indikator halaman aktif.
- **Batas kontras:** Teks normal minimal 4.5:1, teks besar (>=18px) dan batas kontrol non-teks minimal 3:1.

## Tipografi

- **Display (`Fraunces`):** Judul halaman dan section (`.section-title`) untuk memberi karakter editorial yang berbeda dari portofolio developer generik.
- **Body (`Figtree`):** Paragraf Indonesia panjang agar nyaman dibaca di mobile dan desktop.
- **Mono (`IBM Plex Mono`):** Hanya untuk metadata kecil (tanggal, periode, daftar tag, nomor pencatatan HKI), tidak dipakai untuk heading.

## Bentuk, Permukaan, & Layout

- **Kontainer:** `max-w-6xl mx-auto px-5 sm:px-8` pada seluruh section utama dan `/copyright`.
- **Radius:** `rounded-md` sebagai default seragam pada tombol, gambar, input, dan dialog. Hindari `rounded-2xl`/`rounded-3xl`/`rounded-full` dekoratif.
- **Elevasi:** Utamakan garis batas `border-t`/`border` dan ruang kosong. Tidak memakai `backdrop-blur` berlapis atau `shadow-xl` pada kartu.
- **Aksesibilitas:** Target sentuh minimal 44x44px, indikator `:focus-visible` jelas, seluruh kontrol adalah `<button>`/`<a>` native, dialog mengelola fokus dan menutup dengan `Escape`, dan setiap section dinamis punya state loading/error yang jujur.
