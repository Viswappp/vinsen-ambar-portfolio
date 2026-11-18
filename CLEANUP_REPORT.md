# Laporan Audit & Cleanup — Vinsen Ambar Portfolio

**Sumber:** `portofolio.zip` yang dilampirkan pengguna (18 November 2026).

## Temuan utama

- Arsip awal sekitar **222 MB**, 24.207 entri termasuk dependensi Windows
  (`node_modules`), cache `.next`, dan direktori `.git`.
- Di luar cache/dependensi/git ada **153 file**, termasuk banyak file backup
  lama, installer `.bat` / `.mjs`, dan CSS patch dari beberapa iterasi.
- Source memiliki **10 project slug, 10 case study, dan 10 thumbnail .webp**.
  Seluruh slug dan nama file gambar sudah cocok.
- `ProjectTypeLabels.tsx` sudah ada, tetapi belum dipanggil di galeri.
- `ProjectCaseStudy.tsx` sebelumnya bisa menampilkan ruang kosong untuk
  `headline` dan durasi yang tidak terisi serta tombol link tanpa URL.
- `app/layout.tsx` memuat script tema panjang sebagai satu string ter-escape.
  Logika Theme V4.1 sebenarnya sudah ada dan digunakan.
- Terdapat dua versi jumpscare, tetapi hanya `ProfileIntroV3` yang
  dipanggil dari homepage.
- `README.md` sebelumnya masih membahas prototipe lama.
- File konfigurasi ESLint ada, tetapi dependensi ESLint tidak terdapat pada
  `package.json`; konfigurasi tersebut tidak dibawa tanpa menambahkan
  tool baru yang belum diuji.

## Yang dibersihkan

- `node_modules/`, `.next/`, `.git/` tidak dibawa ke paket bersih.
- Backup `*.backup*`, `backups/`, `module-patches/`, `patch/`, `patches/`,
  `scripts/` installer lama dan berkas `.bat` dibuang dari paket final.
- Komponen tak dipakai `ProfileJumpscare.*`, `SocialLinks.*`, dan aset scaffold
  Next.js bawaan dihapus.
- Fallback gambar komposit `projects-overview.png` dihapus karena **semua**
  proyek sudah punya thumbnail individual. `ProjectCover.tsx` kini memakai
  gambar sesuai slug secara langsung.
- Data demo `services` dan `workflow` dihapus dari `data/portfolio.ts`
  karena tidak lagi dirender oleh website.
- Info kontak dipusatkan di `data/portfolio.ts`.
- Script inisialisasi Theme V4.1 dipindah ke `lib/themeBootstrap.ts` agar
  `app/layout.tsx` lebih terbaca, tanpa mengubah logika script.
- Komponen Project Case Study dirapikan, bagian kosong dan link tak valid
  disembunyikan, serta label Website dipasang pada kartu terkait.
- `.gitignore` diperluas untuk menghindari cache, file lokal dan backup.
- README, panduan deployment, serta laporan cleanup ditulis ulang.

## Yang sengaja dipertahankan

- Isi teks **semua** case study dan Experience. Tidak diubah secara substantif.
- Theme V4.1 (interaksi tombol, persistensi, aturan visual Bright/Dark).
- Intro V3 dengan framing area mata, sessionStorage, dan mode preview.
- Filter kategori native, Experience slider, tab Skills & Tools, desain utama.
- Seluruh 10 gambar proyek, foto profil WebP dan PDF resume.
- Dua file CSS tema yang memang dipakai (`app/globals.css`,
  `app/theme-dark.css`) agar hasil Dark Mode lama tidak berubah.

## Verifikasi

- Pemeriksaan sintaks TypeScript/TSX dengan Babel parser: **lulus**.
- `tsc --noEmit` dengan dependency dari arsip: **lulus**.
- Data: 10 slug ↔ 10 case study ↔ 10 thumbnail: **cocok**.
- Production build di lingkungan audit **belum bisa diselesaikan**:
  Next.js memerlukan SWC Linux yang tidak tersedia di arsip Windows,
  sementara unduhan package terkena kegagalan DNS (`EAI_AGAIN`).
  Jalankan `npm ci && npm run build` di komputer pengguna sebelum deploy.

## Masih perlu ditinjau pemilik website

- Izin mempublikasikan pekerjaan atau penjelasan terkait klien/perusahaan.
- Resume PDF akan dapat diakses publik.
- Sejumlah `releaseLinks` pada proyek Software tidak memiliki URL;
  tombolnya sengaja tidak ditampilkan sampai URL resmi tersedia.
- Metadata `robots` tetap `noindex, nofollow` dan boleh diubah sesudah
  seluruh isi website ditinjau dan siap diindeks.
