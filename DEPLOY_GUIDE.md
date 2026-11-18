# Panduan Deploy Portofolio Vinsen Ambar

**Pilihan yang disarankan:** GitHub (menyimpan kode) + **Cloudflare Pages Free**
(menayangkan website). Repository GitHub boleh **Private**; website tetap
dapat diakses publik melalui alamat `*.pages.dev`.

> Gunakan folder hasil ekstraksi paket CLEAN, bukan ZIP utuh sebagai satu
> file di repository. Jangan menimpa folder kerja lama sebelum membuat backup.

## Tahap 1 — Periksa di komputer

1. Ekstrak `Vinsen_Ambar_Portfolio_Clean_Deploy_Ready.zip` ke folder baru
   (misalnya `D:\\Projects\\vinsen-ambar-portfolio`).
2. Buka folder itu dengan VS Code.
3. Pastikan Node.js 22 dan Git sudah terpasang:

   ```powershell
   node -v
   npm -v
   git --version
   ```

4. Dari terminal VS Code pada folder project:

   ```powershell
   npm ci
   npm run typecheck
   npm run build
   ```

5. Build yang berhasil akan membuat folder `out/`, termasuk
   `out/projects/<slug>/index.html` untuk setiap slug yang sudah terdaftar.
   Folder `out/` tidak perlu dimasukkan ke GitHub.

Jika `npm run build` gagal, **jangan deploy dulu**. Perbaiki error TypeScript,
asset, atau build yang ditunjukkan terminal.

## Tahap 2 — Buat repository GitHub

1. Masuk ke https://github.com/new
2. Nama repository: `vinsen-ambar-portfolio` (atau nama lain).
3. Pilih **Private** jika tidak ingin source code dibuka untuk umum.
4. Jangan buat README, `.gitignore`, atau license otomatis, karena file
   terkait sudah ada di folder.
5. Klik **Create repository**.

Di terminal VS Code, pada folder portofolio yang baru:

```powershell
git init
git add .
git commit -m "Clean QA portfolio ready for deployment"
git branch -M main
git remote add origin https://github.com/USERNAME_GITHUB/vinsen-ambar-portfolio.git
git push -u origin main
```

Ganti `USERNAME_GITHUB` dengan username GitHub yang benar. Login GitHub
menggunakan browser/Git Credential Manager jika diminta.

**Jika memakai repo yang sudah pernah dihubungkan ke GitHub**: periksa
`git status` dan `git remote -v` dahulu. Jangan jalankan `git init` atau
tambahkan `origin` kedua secara sembarangan.

Sesudah push, pastikan repository memuat `app/`, `components/`, `data/`,
`public/`, `package.json`, dan `package-lock.json`, tetapi **tidak**
memuat `node_modules/`, `.next/`, atau `.env`.

## Tahap 3 — Hubungkan GitHub ke Cloudflare Pages

1. Buka https://dash.cloudflare.com/
2. Masuk ke **Workers & Pages** lalu buat aplikasi Pages.
3. Pilih **Connect to Git** atau pilihan impor repository Git.
4. Hubungkan akun GitHub; beri akses ke repository portofolio.
5. Pilih repository yang dibuat, branch `main`.
6. Isi **Build settings**:

   | Setting | Isi |
   | --- | --- |
   | Framework preset | `Next.js (Static HTML Export)` |
   | Production branch | `main` |
   | Build command | `npm run build` |
   | Build output directory | `out` |
   | Root directory | `/` (root repository) |

7. Mulai deploy. Jika versi Node pada log tidak kompatibel, atur variabel
   environment `NODE_VERSION=22` di pengaturan build lalu deploy ulang.
8. Saat sukses, Cloudflare memberikan URL `https://nama-project.pages.dev`.
   Nama itu harus tersedia; bukan URL yang otomatis dimiliki.

## Tahap 4 — Uji website publik

- Buka homepage dari perangkat lain melalui jaringan internet, bukan IP lokal.
- Uji tombol Bright/Dark dan lakukan refresh serta pindah halaman.
- Uji semua 10 detail proyek, khususnya Discounty dan Tormented Souls 2.
- Uji filter Projects, Experience slider, dan Skills/Tools.
- Uji resume, LinkedIn, Instagram, email, dan external store links.
- Pastikan gambar dan animasi intro tidak terpotong di ponsel.
- Uji animasi sekali per sesi; untuk pengujian ulang pakai `?previewIntro=1`.

Jika ada halaman proyek 404, periksa slug dan `generateStaticParams()`.
Jika file gambar 404, cek nama `.webp` persis sama dengan slug.

## Tahap 5 — Update setelah online

Setiap kali mengubah isi proyek dan sudah puas dengan hasil lokal:

```powershell
npm run typecheck
npm run build
git add .
git commit -m "Update portfolio content"
git push
```

Cloudflare Pages otomatis membangun dan mempublikasikan commit baru.

## Catatan penting

- `output: "export"` berarti tidak ada server Node.js untuk runtime.
  Fitur seperti API routes dinamis, Server Actions, dan server-side auth
  memerlukan metode hosting berbeda.
- Repository GitHub **private** tidak membuat website menjadi private.
- Resume PDF dan deskripsi proyek yang dipublikasikan dapat diakses publik.
- Robots `noindex` pada aplikasi ini hanya mengatur indeks mesin pencari,
  **bukan** keamanan atau proteksi akses.
- Jangan commit `.env`, token, password, informasi klien rahasia, atau
  dokumen internal perusahaan.

Dokumentasi resmi:
- https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/
- https://developers.cloudflare.com/pages/get-started/git-integration/
- https://nextjs.org/docs/app/guides/static-exports
