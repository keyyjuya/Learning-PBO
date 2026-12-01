# PBOVERSE

**Platform belajar Pemrograman Berorientasi Objek (Java) + persiapan UAS — frontend-only.**

PBOVERSE menggabungkan rangkuman delapan modul PBO, 21 checkpoint interaktif, 56 soal latihan, ruang praktik kode Java, dan simulasi UAS 40 soal/120 menit dalam satu antarmuka editorial yang tenang dan fokus membaca. Seluruh progres disimpan di browser pengguna; tidak ada backend, autentikasi, API berbayar, atau klaim eksekusi Java palsu.

> **Ringkas:** 8 bab · 21 checkpoint (6 jenis) · 56 soal · 40 soal simulasi UAS / 120 menit · ekspor–impor JSON dengan validasi Zod.

---

## Daftar Isi

- [Fitur Utama](#fitur-utama)
- [Teknologi](#teknologi)
- [Memulai](#memulai)
- [Skrip npm](#skrip-npm)
- [Rute Aplikasi](#rute-aplikasi)
- [Struktur Proyek](#struktur-proyek)
- [Arsitektur Konten](#arsitektur-konten)
- [Model Penilaian](#model-penilaian)
- [Penyimpanan Lokal & Privasi](#penyimpanan-lokal--privasi)
- [Aksesibilitas & Gerak](#aksesibilitas--gerak)
- [Verifikasi Kualitas](#verifikasi-kualitas)
- [Keterbatasan yang Diketahui](#keterbatasan-yang-diketahui)
- [Lisensi & Atribusi](#lisensi--atribusi)
- [Kontribusi](#kontribusi)

---

## Fitur Utama

### Pembelajaran

- **8 bab lengkap** yang mengikuti urutan Modul 1–8: pengenalan Java, konsep dasar OOP, enkapsulasi, inheritance, polymorphism, abstract class & interface, relasi antarobjek, serta error handling & Java I/O.
- Setiap bab memuat tujuan pembelajaran, penjelasan bertahap, tabel ringkasan, diagram konsep, contoh kode Java, telusur kode, istilah penting, kesalahan umum, checkpoint, ringkasan, pertanyaan diskusi, eksperimen praktikum, dan referensi halaman sumber.
- **Label integritas konten:** setiap bagian ditandai `Berbasis sumber` (*source-based*) atau `Tambahan` (*supplementary*), lengkap dengan rujukan halaman PDF.
- **Daftar isi** yang dapat dilipat di mobile dan menempel (*sticky*) di desktop, dengan progres bab serta tombol tandai selesai/bookmark.

### Checkpoint interaktif (6 jenis)

| Jenis | Perilaku |
|---|---|
| **Predict Output** | Menampilkan kode Java, memvalidasi prediksi output, menampilkan output benar dan penjelasan; dapat dicoba ulang. |
| **Find the Bug** | Menampilkan kode bermasalah, meminta identifikasi penyebab, lalu menampilkan kode perbaikan dan alasannya. |
| **Complete Code** | Menyediakan kode dengan rumpang `[n]`; setiap isian divalidasi terhadap daftar jawaban yang diterima. |
| **Quick Quiz** | Pilihan ganda dengan umpan balik langsung, pembahasan, dan percobaan ulang. |
| **Match Concept** | Memasangkan istilah dengan definisi memakai kontrol native yang ramah keyboard (bukan drag-and-drop wajib). |
| **Code Challenge** | Tugas menulis kode, petunjuk, solusi model, output diharapkan, dan rubrik penilaian mandiri. |

### Latihan & simulasi UAS

- **Pusat Latihan** dengan filter bab, jenis soal, dan tingkat kesulitan; setiap soal memiliki pembahasan dan jawaban acuan.
- **56 soal** tersedia: 40 soal paket simulasi UAS + 16 *drill* tambahan (2 per bab), sehingga setiap bab memiliki 7 soal latihan.
- **Simulasi UAS komprehensif**: 40 soal, 120 menit, komposisi 15 pilihan ganda, 5 prediksi output, 5 cari bug, 5 lengkapi kode, 5 analisis/uraian, dan 5 implementasi kode.
- Timer berbasis *timestamp* (tetap akurat setelah refresh), navigasi nomor soal, tandai untuk ditinjau, penyimpanan jawaban otomatis, dialog konfirmasi submit, dan pengumpulan otomatis saat waktu habis.
- **Hasil simulasi**: skor objektif otomatis, skor rubrik mandiri terpisah, analisis penguasaan per bab, dan pembahasan seluruh jawaban.
- **Label sumber soal:** `Latihan Adaptasi UAS` (*uas-inspired*) vs `Latihan Orisinal` (*original*). Soal adaptasi bukan naskah resmi UAS.

### Praktik kode

- **Monaco Editor** dengan penyorotan sintaks Java, nomor baris, mode gelap fokus, tombol salin dan reset.
- Prediksi output dapat **diperiksa** terhadap output yang diharapkan (perbandingan teks, bukan eksekusi).
- Label tegas **Code Practice**, bukan *Run Java*. Kode tidak dikompilasi atau dieksekusi di browser.

### Progres & data

- Dashboard “Lanjutkan Belajar”, progres modul, aktivitas terbaru, dan pintasan simulasi.
- Halaman Progres: bab selesai, checkpoint lulus, akurasi latihan, area lemah, riwayat simulasi, dan rekomendasi.
- **Ekspor/impor JSON** dengan validasi skema Zod, serta **reset** dengan dialog konfirmasi.
- Bookmark bab dan soal, preferensi tampilan, dan sesi ujian aktif yang bertahan setelah refresh.

---

## Teknologi

| Lapisan | Teknologi |
|---|---|
| Framework | Next.js **16.4.6** (App Router) |
| UI | React **19.3.0**, TypeScript, Tailwind CSS **4.3.3** |
| Komponen | Pola shadcn/ui di atas primitif Radix (`dialog`, `tabs`, `progress`, `slot`) + CVA |
| Animasi | Anime.js **4.5.0** (dipakai terbatas, menghormati `prefers-reduced-motion`) |
| Editor kode | Monaco Editor melalui `@monaco-editor/react` |
| Ikon | Lucide React |
| State | Zustand **5.1.0** + `persist` (localStorage) |
| Validasi | Zod **4.6.7** |
| Prosa | `react-markdown` + `remark-gfm` tersedia untuk perluasan prosa |

Tidak ada backend, basis data server, autentikasi, API berbayar, atau kunci API.

---

## Memulai

### Prasyarat

- **Node.js 20.9+** (disarankan 22 LTS atau lebih baru; proyek diuji pada Node 25)
- **npm 10+**

### Instalasi & pengembangan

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

`npm run start` menjalankan server produksi pada port 3000 secara default. Gunakan variabel `PORT` untuk mengganti port:

```bash
# PowerShell
$env:PORT=3210; npm run start
```

### Deploy ke GitHub Pages

Situs live: <https://zann06.github.io/PBOVERSE/>

Ekspor statis dibuat otomatis oleh workflow `.github/workflows/deploy-pages.yml` setiap kali `main` di-push. Untuk menghasilkan ekspor statis secara lokal:

```bash
# PowerShell
$env:GITHUB_PAGES="true"; npm run build
```

Hasil ekspor berada di `out/` dan memakai `basePath` `/PBOVERSE` agar aset serta tautan tetap benar saat disajikan dari GitHub Pages. Tanpa variabel `GITHUB_PAGES`, `npm run build` tetap menghasilkan build Next.js biasa yang bisa dijalankan dengan `npm run start`.

### Pemeriksaan kualitas

```bash
npx tsc --noEmit   # pemeriksaan tipe
npm run lint       # ESLint
npm run build      # build produksi
```

---

## Skrip npm

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Menjalankan server pengembangan Next.js. |
| `npm run build` | Membuat build produksi (semua halaman statis/SSG). |
| `npm run start` | Menjalankan hasil build produksi (build Next.js biasa). |
| `npm run lint` | Menjalankan ESLint untuk seluruh proyek. |

---

## Rute Aplikasi

| Rute | Halaman |
|---|---|
| `/` | Beranda: proposisi belajar, jalur 8 modul, pengenalan fitur, pintasan UAS. |
| `/dashboard` | Dashboard “Lanjutkan Belajar”, progres modul, aktivitas, rekomendasi. |
| `/materi` | Daftar seluruh bab. |
| `/materi/[slug]` | Pembaca bab lengkap dengan checkpoint dan navigasi antar bab. |
| `/latihan` | Pusat Latihan dengan filter dan pembahasan. |
| `/latihan/[slug]` | Latihan khusus satu bab. |
| `/praktik-kode` | Ruang praktik Java dengan Monaco Editor dan validasi prediksi output. |
| `/simulasi-uas` | Ringkasan paket, komposisi soal, dan tombol mulai/lanjutkan. |
| `/simulasi-uas/mulai` | Sesi simulasi 120 menit (timer, navigasi, tandai, submit). |
| `/hasil?id=<id>` | Hasil simulasi, analisis per bab, rubrik mandiri, pembahasan. |
| `/progres` | Progres lengkap, area lemah, riwayat, ekspor/impor/reset. |
| `/tentang` | Tujuan, integritas konten, privasi data, catatan penilaian. |

Navigasi utama: **Beranda · Materi · Latihan · Simulasi UAS · Progres · Tentang**.

---

## Struktur Proyek

```text
src/
├── app/                        # Rute App Router + layout + globals.css
│   ├── materi/[slug]/          # Pembaca bab
│   ├── latihan/[slug]/         # Latihan per bab
│   ├── simulasi-uas/mulai/     # Sesi ujian
│   ├── hasil/                  # Hasil ujian (ID via query string)
│   └── ...
├── components/
│   ├── chapter/                # ChapterReader, ConceptDiagram
│   ├── checkpoints/            # 6 widget checkpoint + shell + router
│   ├── code/                   # CodeBlock, JavaCodePractice, CodePracticeClient
│   ├── exam/                   # Simulasi, hasil, tombol mulai
│   ├── layout/                 # Navbar, Footer, PageHeader, MotionReveal
│   ├── practice/               # Pusat Latihan
│   ├── progress/               # Dashboard, progres, ekspor/impor
│   ├── questions/              # Form jawaban, badge, solusi
│   └── ui/                     # Komponen dasar bergaya shadcn/ui
├── content/
│   ├── chapters/               # chapter-01 … chapter-08 (konten terverifikasi)
│   └── assessments/            # Bank soal + blueprint simulasi
├── lib/
│   ├── motion/                 # Pembungkus Anime.js + reduced motion
│   ├── scoring/                # Penilaian soal objektif
│   ├── validation/             # Skema Zod ekspor/impor
│   └── utils.ts                # cn, format durasi, normalisasi jawaban
├── stores/                     # Zustand persist (localStorage)
└── types/                      # Tipe konten, soal, sesi, hasil
```

Konten pembelajaran dipisahkan dari komponen: bab dan soal adalah data TypeScript yang divalidasi tipe, bukan markup yang tersebar di JSX.

---

## Arsitektur Konten

- **Sumber utama:** delapan PDF modul di `references/` dan dokumen `references/UAS PBO 25-26 (1).pdf`. Hasil audit sumber tercatat di [`CONTENT_INVENTORY.md`](./CONTENT_INVENTORY.md).
- **Pemisahan bab:** setiap bab berada di `src/content/chapters/chapter-0n/index.ts` dan diekspor melalui `src/content/chapters/index.ts`.
- **Bank soal:** `part-a.ts` (`uas-01`–`uas-20`, Modul 1–4), `part-b.ts` (`uas-21`–`uas-40`, Modul 5–8), lalu `extra-drills.ts` (16 soal tambahan). `question-bank.ts` menggabungkan semuanya dan menyediakan helper pencarian.
- **Blueprint simulasi:** `uas-comprehensive.ts` mendefinisikan durasi 120 menit, komposisi 40 soal, dan catatan integritas/penilaian.
- **Label integritas:** `sourceType: "source-based" | "supplementary"` pada konten bab; `sourceType: "uas-inspired" | "original"` pada soal.
- **Catatan sumber yang disengaja:** perbedaan tabel operator logika Modul 1 (Subbab 1.9.4 vs 1.9.7) dan penomoran slot Soal 1 UAS (`[1]..[5]` vs `[1]..[7]`) didokumentasikan, bukan disembunyikan.

> Dokumen UAS yang tersedia hanya memuat halaman 4–9 (Soal Uraian 1–4) dari naskah 9 halaman. Karena itu soal UAS di PBOVERSE adalah **latihan adaptasi pola**, bukan reproduksi naskah resmi.

---

## Model Penilaian

- **Objektif otomatis (30 soal simulasi):** pilihan ganda, prediksi output, cari bug, dan lengkapi kode. Prediksi output mendukung beberapa jawaban yang diterima setelah normalisasi spasi/baris.
- **Rubrik mandiri (10 soal simulasi):** analisis kode/uraian dan implementasi kode tidak diklaim dinilai otomatis. Pengguna menilai dirinya dengan rubrik dan membandingkan solusi acuan; skor ditampilkan terpisah dari skor objektif.
- **Tanpa eksekusi Java:** tidak ada kompilasi atau output palsu. Validasi kode bersifat tekstual dan instruksional.

---

## Penyimpanan Lokal & Privasi

- Data disimpan di `localStorage` dengan kunci **`pboverse-learning-state-v1`**.
- Yang disimpan: bab selesai, checkpoint lulus, percobaan latihan, bookmark bab/soal, sesi ujian aktif, riwayat hasil ujian, dan preferensi.
- **Ekspor** menghasilkan berkas `pboverse-progres-YYYY-MM-DD.json`.
- **Impor** memvalidasi JSON dengan Zod; berkas yang tidak sesuai skema ditolak dengan pesan kesalahan.
- **Reset** memerlukan konfirmasi dialog dan menghapus seluruh data lokal.
- Tidak ada data yang dikirim ke server. Konsekuensinya, progres tidak tersinkron antarperangkat dan hilang jika data situs dibersihkan.

---

## Aksesibilitas & Gerak

- HTML semantik, landmark, `aria-current` pada navigasi, label form eksplisit, dan *skip link* “Lompat ke konten utama”.
- Umpan balik benar/salah tidak bergantung pada warna saja (teks dan ikon disertai penjelasan).
- Kontrol native (`select`, radio, input) untuk interaksi yang ramah keyboard; fokus terlihat jelas.
- Animasi Anime.js dibatasi pada *reveal* dan umpan balik singkat. `prefers-reduced-motion` dinonaktifkan melalui helper dan CSS.
- Layout diuji untuk lebar 360, 390, 768, 1024, dan 1440 px; tabel dan blok kode dapat digulir horizontal tanpa memecah halaman.

---

## Verifikasi Kualitas

Status terakhir:

- `npx tsc --noEmit` — lolos tanpa error.
- `npm run lint` — lolos tanpa peringatan.
- `npm run build` — sukses; seluruh halaman statis/SSG (termasuk ekspor statis untuk GitHub Pages).
- Seluruh rute utama merespons `200`; rute tak dikenal mengembalikan `404`.
- Verifikasi hidrasi dengan Chrome headless: `/`, `/dashboard`, `/progres`, `/simulasi-uas/mulai`, `/praktik-kode`, `/hasil?id=sample`, dan halaman bab merender konten klien yang diharapkan setelah JavaScript berjalan (termasuk sesi simulasi dan editor praktik).
- Contoh kode Java mandiri (14 snippet lintas 8 bab) dikompilasi dengan `javac` dan dijalankan dengan `java`; output aktual cocok dengan `expectedOutput` yang didokumentasikan.
- Kelima soal `predict-output` pada paket simulasi UAS juga dikompilasi dan dijalankan; seluruh kunci jawaban cocok dengan output aktual.
- Blueprint simulasi diverifikasi: 40 soal dengan distribusi 15/5/5/5/5/5 dan total 107 poin.

Rincian audit sumber dan status implementasi ada di [`CONTENT_INVENTORY.md`](./CONTENT_INVENTORY.md) dan [`IMPLEMENTATION_STATUS.md`](./IMPLEMENTATION_STATUS.md).

---

## Keterbatasan yang Diketahui

- **Frontend-only:** tidak ada akun, sinkronisasi cloud, atau backend. Data terikat pada browser/perangkat.
- **Tidak ada runtime Java:** Monaco Editor adalah alat latihan menulis kode; tidak ada kompilasi/eksekusi.
- **UAS referensi parsial:** hanya halaman 4–9 yang tersedia; soal UAS bersifat adaptasi pola.
- **Penilaian esai/kode** bergantung pada evaluasi mandiri, bukan model bahasa atau kompilator.
- **Konten** disusun ulang dari PDF modul; untuk keputusan akademik, selalu rujuk dokumen asli.

---

## Lisensi & Atribusi

Kode sumber PBOVERSE dilisensikan di bawah **MIT License** — lihat [`LICENSE`](./LICENSE).

Materi pembelajaran diturunkan dari delapan modul PBO dan dokumen referensi UAS. Hak atas materi asli tetap dimiliki penulis/penyusun modul dan institusi terkait. PBOVERSE hanya menyajikan rangkuman, latihan, dan adaptasi untuk tujuan belajar; bukan pengganti dokumen resmi.

---

## Kontribusi

Panduan kontribusi, aturan penulisan konten, dan *definition of done* tersedia di [`CONTRIBUTING.md`](./CONTRIBUTING.md).