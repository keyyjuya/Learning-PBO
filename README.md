<p align="center">
  <img src="public/brand/logo-banner.png" alt="PBOVERSE — Belajar PBO lewat kode dan soal" width="100%">
</p>

<p align="center">
  <a href="https://zann06.github.io/PBOVERSE/"><img alt="Live Demo" src="https://img.shields.io/badge/Live_Demo-GitHub_Pages-2E5A6B?style=for-the-badge&logo=github&logoColor=white"></a>
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-16.4.6-000000?style=for-the-badge&logo=nextdotjs&logoColor=white">
  <img alt="React" src="https://img.shields.io/badge/React-19.3.0-149ECA?style=for-the-badge&logo=react&logoColor=white">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white">
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white">
</p>

<p align="center">
  <img alt="License: MIT" src="https://img.shields.io/badge/License-MIT-3F7A5E?style=for-the-badge">
  <img alt="Frontend only" src="https://img.shields.io/badge/Frontend--only-no_backend-C0843A?style=for-the-badge">
  <img alt="PRs welcome" src="https://img.shields.io/badge/PRs-welcome-5C7F6D?style=for-the-badge">
</p>

<p align="center">
  <strong>Buku belajar Pemrograman Berorientasi Objek (Java) yang interaktif.</strong><br>
  Rangkuman singkat, demo kode, dan latihan soal — tanpa akun, tanpa backend.
</p>

<p align="center">
  <a href="https://zann06.github.io/PBOVERSE/"><strong>Buka PBOVERSE →</strong></a>
</p>

---

## Sorotan

| Aspek | Detail |
|---|---|
| Materi | 8 bab Modul 1–8, dari pengenalan Java sampai error handling dan Java I/O. |
| Checkpoint | 21 latihan interaktif dalam 6 jenis: tebak output, cari bug, lengkapi kode, kuis, pencocokan konsep, dan tantangan kode. |
| Latihan | 56 soal dengan pembahasan, filter bab/jenis/kesulitan, dan bookmark. |
| Simulasi UAS | 40 soal, 120 menit, 107 poin, lengkap dengan timer, analisis per bab, dan rubrik mandiri. |
| Praktik kode | Monaco Editor untuk membaca, mengubah, dan menyalin contoh Java, lalu memeriksa prediksi output. |
| Progres lokal | Tersimpan otomatis di browser (`localStorage`), bisa diekspor dan diimpor sebagai JSON. |
| Tema antarmuka | Nuansa papan tulis dan kertas hangat dengan panel kode bergaya chalkboard. |

> Tanpa backend, autentikasi, API berbayar, atau klaim eksekusi Java palsu. Seluruh aplikasi berjalan sebagai situs statis.

---

## Rute Aplikasi

| Rute | Halaman |
|---|---|
| `/` | Beranda: hero, jalur 8 modul, demo kode interaktif, soal contoh, dan CTA simulasi. |
| `/materi` | Daftar seluruh bab beserta progres. |
| `/materi/[slug]` | Pembaca bab: penjelasan ringkas, lab kode, latihan, dan ringkasan. |
| `/latihan` | Pusat Latihan dengan filter dan pembahasan. |
| `/latihan/[slug]` | Latihan khusus satu bab. |
| `/praktik-kode` | Ruang praktik Java dengan Monaco Editor. |
| `/simulasi-uas` | Ringkasan paket, komposisi soal, dan tombol mulai/lanjutkan. |
| `/simulasi-uas/mulai` | Sesi simulasi 120 menit dengan timer, navigasi, tandai, dan submit. |
| `/hasil?id=<id>` | Hasil simulasi, analisis per bab, rubrik, dan pembahasan. |
| `/progres` | Progres, area lemah, riwayat, ekspor/impor, dan reset. |
| `/tentang` | Tujuan, integritas konten, privasi data, dan catatan penilaian. |

Navigasi utama: **Beranda · Materi · Latihan · Simulasi UAS · Progres · Tentang**.

---

## Teknologi

| Lapisan | Teknologi |
|---|---|
| Framework | Next.js **16.4.6** (App Router, static export) |
| UI | React **19.3.0**, TypeScript 5, Tailwind CSS **4.3.3** |
| Komponen | Pola shadcn/ui di atas primitif Radix dan CVA |
| Animasi | Anime.js, dipakai terbatas dan menghormati `prefers-reduced-motion` |
| Editor kode | Monaco Editor (`@monaco-editor/react`) |
| Ikon | Lucide React |
| State | Zustand dengan `persist` (`localStorage`) |
| Validasi | Zod |

---

## Memulai

Prasyarat: Node.js 20.9+ (disarankan 22 LTS) dan npm 10+.

```bash
npm install
npm run dev
```

Buka <http://localhost:3000>.

### Build produksi

```bash
npm run build
npm run start
```

### Deploy ke GitHub Pages

Situs live: <https://zann06.github.io/PBOVERSE/>

Workflow `.github/workflows/deploy-pages.yml` membuat ekspor statis setiap kali `main` di-push. Untuk mencobanya secara lokal:

```powershell
$env:GITHUB_PAGES="true"; npm run build
```

Hasil ekspor berada di `out/` dan memakai `basePath` `/PBOVERSE`.

---

## Skrip npm

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Menjalankan server pengembangan Next.js. |
| `npm run build` | Membuat build produksi dengan seluruh halaman statis/SSG. |
| `npm run start` | Menjalankan hasil build produksi. |
| `npm run lint` | Menjalankan ESLint. |

---

## Struktur Proyek

```text
src/
├── app/                    # Rute App Router, layout, globals.css, ikon brand
│   ├── materi/[slug]/      # Pembaca bab
│   ├── latihan/[slug]/     # Latihan per bab
│   ├── simulasi-uas/mulai/ # Sesi ujian
│   ├── hasil/              # Hasil ujian (ID via query string)
│   └── ...
├── components/
│   ├── brand/              # LogoMark resmi (inline SVG)
│   ├── chapter/            # ChapterReader, ConceptDiagram
│   ├── checkpoints/        # 6 widget checkpoint, shell, dan router
│   ├── code/               # CodeBlock, JavaCodePractice, CodePracticeClient
│   ├── exam/               # Simulasi, hasil, dan tombol mulai
│   ├── home/               # ModulePath, CodeDemo, SampleQuestion
│   ├── layout/             # Navbar, Footer, PageHeader, MotionReveal
│   ├── practice/           # Pusat Latihan
│   ├── progress/           # Dashboard, progres, ekspor/impor
│   ├── questions/          # Form jawaban, badge, dan solusi
│   └── ui/                 # Komponen dasar bergaya shadcn/ui
├── content/
│   ├── chapters/           # chapter-01 sampai chapter-08
│   └── assessments/        # Bank soal dan blueprint simulasi
├── lib/                    # Motion, scoring, validation, dan utils
├── stores/                 # Zustand persist (localStorage)
└── types/                  # Tipe konten, soal, sesi, dan hasil

public/brand/               # Logo resmi (SVG, PNG, banner README)
```

Konten pembelajaran adalah data TypeScript yang tervalidasi tipe, bukan markup yang tersebar di JSX.

---

## Brand dan Logo

Logo resmi tersedia dalam beberapa format:

| Berkas | Kegunaan |
|---|---|
| `public/brand/logo-mark.svg` | Mark utama untuk favicon dan aplikasi. |
| `public/brand/logo-mark.png` | Mark 512×512 untuk dokumen. |
| `public/brand/logo-lockup.svg` | Lockup horizontal berisi mark dan wordmark. |
| `public/brand/logo-banner.png` | Banner header README. |
| `src/app/icon.svg` | Ikon browser modern. |
| `src/app/favicon.ico` | Ikon fallback 16/32/48 px. |
| `src/app/apple-icon.png` | Ikon iOS dan home screen. |
| `src/app/opengraph-image.png` | Gambar pratinjau saat tautan dibagikan. |

Mark resmi berupa topi wisuda yang bidang atasnya membentuk buku terbuka, di atas papan teal hangat dengan tassel amber.

---

## Model Penilaian

- **Objektif otomatis (30 soal simulasi):** pilihan ganda, prediksi output, cari bug, dan lengkapi kode. Prediksi output menerima beberapa variasi spasi dan baris.
- **Rubrik mandiri (10 soal simulasi):** analisis/uraian dan implementasi kode dinilai dengan rubrik dan solusi acuan, ditampilkan terpisah dari skor objektif.
- **Tanpa eksekusi Java:** validasi kode bersifat tekstual dan instruksional.

---

## Privasi dan Penyimpanan

- Data disimpan di `localStorage` dengan kunci `pboverse-learning-state-v1`.
- Data yang disimpan: bab selesai, checkpoint lulus, percobaan latihan, bookmark, sesi ujian, riwayat hasil, dan preferensi.
- Ekspor menghasilkan `pboverse-progres-YYYY-MM-DD.json`; impor divalidasi dengan Zod.
- Tidak ada data yang dikirim ke server. Progres tidak tersinkron antarperangkat.

---

## Aksesibilitas dan Gerak

- HTML semantik, landmark, `aria-current`, label form eksplisit, dan skip link.
- Dropdown kustom berbasis ARIA listbox tanpa popup `<select>` native, tetap ramah keyboard.
- Umpan balik benar/salah disertai teks dan ikon, tidak hanya warna.
- Animasi dibatasi dan dinonaktifkan saat `prefers-reduced-motion` aktif.
- Diuji pada lebar 360, 390, 768, 1024, dan 1440 px; tabel dan blok kode dapat digulir horizontal.

---

## Verifikasi Kualitas

- `npx tsc --noEmit` lolos tanpa error.
- `npm run lint` lolos tanpa peringatan.
- `npm run build` dan `GITHUB_PAGES=true npm run build` sukses.
- Seluruh rute utama merespons `200`; rute tak dikenal mengembalikan `404`.
- 14 snippet Java dan 5 soal `predict-output` diverifikasi dengan `javac`/`java`; output cocok.
- Blueprint simulasi: 40 soal dengan distribusi 15/5/5/5/5/5 dan total 107 poin.

---

## Lisensi dan Atribusi

Kode sumber PBOVERSE dilisensikan di bawah **MIT License**. Lihat [`LICENSE`](./LICENSE).

Materi pembelajaran diturunkan dari delapan modul PBO dan dokumen referensi UAS. Hak atas materi asli tetap milik penulis/penyusun modul dan institusi terkait. PBOVERSE menyajikan rangkuman, latihan, dan adaptasi untuk tujuan belajar, bukan pengganti dokumen resmi.

---

<p align="center">
  Dibuat untuk belajar PBO dengan cara yang lebih hidup.<br>
  <sub>PBOVERSE · PBO Learning</sub>
</p>