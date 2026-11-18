# Vinsen Ambar — QA Engineer Portfolio

Portofolio QA Engineer berbasis **Next.js (App Router) + TypeScript**, dengan
10 halaman proyek, filter kategori, Experience slider, Skills & Tools,
Bright/Dark Mode, dan animasi profil sekali per sesi.

Repositori ini sudah dirapikan dari paket lokal sebelumnya. **Tidak perlu
menyertakan `node_modules`, `.next`, atau folder backup di GitHub.**

## Memulai

Persyaratan: Node.js 22 (atau versi yang didukung Next.js 16) dan npm.

```bash
npm ci
npm run dev
```

Buka `http://localhost:3000`.

Sebelum deploy, jalankan:

```bash
npm run typecheck
npm run build
```

`next.config.ts` menggunakan `output: "export"`. Build menghasilkan direktori
`out/` yang dapat diterbitkan melalui Cloudflare Pages.

## Mengedit konten

| Yang ingin diubah | Lokasi |
| --- | --- |
| Isi halaman utama | `app/page.tsx` |
| Identitas, email, LinkedIn, Instagram | `data/portfolio.ts` |
| Daftar proyek dan slug | `data/portfolio.ts` |
| Deskripsi / isi 10 case study | `data/projectCaseStudies.ts` |
| Label Website / Mobile Application | `data/projectTypeLabels.ts` |
| Data Experience | `data/experience.ts` |
| Skills dan Tools | `components/KeySkillsSection.tsx`, `data/qaTools.ts` |
| Thumbnail | `public/images/projects/<slug>.webp` |
| Foto profil | `public/images/profile/vinsen-profile.webp` |
| Resume PDF | `public/resume/Vinsen-Ambar-CV-2026.pdf` |

Komponen `ProjectCaseStudy.tsx` menyembunyikan section kosong (misalnya
`learnings`, `improvements`, `headline`, dan `genre`). Kartu Results hanya
menampilkan tautan yang mempunyai URL.

## Komponen khusus

- **Theme V4.1** tetap memakai checkbox native + penyimpanan `localStorage`.
  Logika awalnya ada di `lib/themeBootstrap.ts`. Jangan menambah bootstrap lain.
- **Intro V3** tetap di `components/ProfileIntroV3.tsx`.
  Uji animasinya dengan URL `/?previewIntro=1`.
- **ProjectGallery** menggunakan radio HTML untuk filter tanpa bergantung pada
  JavaScript interaktif.
- **Static pages** dibuat dari `generateStaticParams()` pada
  `app/projects/[slug]/page.tsx`.

## Sebelum dibuka untuk publik

Tinjau isi case study, tautan, dan izin publikasi aset perusahaan. Konten PDF
resume akan dapat diakses semua orang melalui website. Metadata `robots`
masih `noindex` agar website belum otomatis dimasukkan indeks mesin pencari.
Kalau seluruh konten sudah siap, ubah pengaturan `robots` di
`app/layout.tsx` dan `app/projects/[slug]/page.tsx`.

Lihat **`DEPLOY_GUIDE.md`** untuk publikasi GitHub + Cloudflare Pages dan
**`CLEANUP_REPORT.md`** untuk ringkasan perubahan terhadap ZIP asli.
