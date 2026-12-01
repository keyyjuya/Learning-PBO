# CONTRIBUTING.md — PBOVERSE

Terima kasih telah berkontribusi. PBOVERSE adalah platform belajar PBO yang **frontend-only** dan **berbasis sumber**. Kualitas konten akademik lebih penting daripada efek visual.

Dokumen ini menjelaskan cara menyiapkan lingkungan, menambah konten, dan memastikan perubahan lolos pemeriksaan sebelum digabungkan.

---

## 1. Prinsip Utama

1. **Sumber adalah kebenaran.** Semua klaim materi harus dapat dilacak ke delapan modul di `references/` atau dokumen UAS yang tersedia.
2. **Bedakan sumber dan tambahan.** Bagian dari modul diberi `sourceType: "source-based"`; penjelasan/istilah/adaptasi di luar modul diberi `sourceType: "supplementary"`.
3. **Jangan mengarang runtime.** Tidak boleh menampilkan kesan bahwa kode Java dikompilasi atau dijalankan jika belum ada runtime Java di browser.
4. **Bedakan soal orisinal dan adaptasi UAS.** Gunakan `"original"` atau `"uas-inspired"` secara jujur; jangan mengklaim soal latihan sebagai naskah resmi.
5. **Baca dulu, baru dekorasi.** White-first, tipografi editorial, dan gerak yang tenang.
6. **Aksesibilitas bukan opsional.** Kontrol harus dapat dijangkau keyboard, label eksplisit, fokus terlihat, dan umpan balik tidak bergantung pada warna saja.

---

## 2. Menyiapkan Lingkungan

```bash
npm install
npm run dev
```

Pemeriksaan sebelum mengirim perubahan:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

Versi acuan: Node.js 20.9+ (disarankan 22 LTS+), Next.js 16.4.6, React 19.3.0, Tailwind CSS 4.3.3.

---

## 3. Konvensi Kode

- **TypeScript strict**; hindari `any` baru dan `@ts-ignore` tanpa alasan tertulis.
- Ikuti gaya di sekitar: komponen fungsi bernama, `interface`/`type` eksplisit, dan util kecil di `src/lib`.
- Gunakan alias impor `@/…`.
- Komponen interaktif memakai `"use client"`; halaman tetap server component bila memungkinkan.
- Jangan menambahkan dependensi baru tanpa kebutuhan yang jelas; proyek sengaja ramping.
- Jangan memakai tipe global hasil generate Next (`LayoutProps`, `PageProps`) karena proyek juga diperiksa dengan `tsc` mandiri. Tipekan `params` secara eksplisit, misalnya `params: Promise<{ slug: string }>`.
- Warna, tipografi, dan spasi mengikuti `DESIGN_SYSTEM.md`. Hindari gradien dekoratif, neon, dan bayangan berlebih.

---

## 4. Menambah atau Mengubah Bab

Bab berada di `src/content/chapters/chapter-0n/index.ts` dengan tipe `ChapterData` (`src/types/curriculum.ts`).

Checklist isi bab (mengacu `AGENT_INSTRUCTIONS.md`):

- [ ] `introduction` dan `learningObjectives` jelas dan terukur.
- [ ] `conceptOverview` + minimal 3 `sections` dengan `paragraphs`/`bulletPoints`/`table` bila relevan.
- [ ] Setiap section memiliki `sourceType` dan `sourcePage` bila berasal dari modul.
- [ ] Minimal 2 `codeExamples` dengan `code`, `expectedOutput`, dan `walkthrough` langkah demi langkah.
- [ ] `diagram` sesuai tipe yang tersedia di `ConceptDiagram`.
- [ ] `commonMistakes` dengan contoh salah/benar bila memungkinkan.
- [ ] Minimal 2 `checkpoints` interaktif (lihat bagian 5).
- [ ] `terminology`, `summary`, `discussionQuestions`, `labExperiments`, dan `sourceReferences`.
- [ ] Perbarui `ALL_CHAPTERS` hanya jika menambah/menghapus bab.

**Verifikasi contoh Java:** jika menambah contoh kode, kompilasi dan jalankan secara lokal (jika memungkinkan) dan pastikan `expectedOutput` sama persis, termasuk spasi dan urutan baris. Contoh yang bergantung pada input `Scanner` atau file harus dijelaskan sebagai skenario, bukan output yang diklaim pasti.

---

## 5. Menambah Checkpoint

Enam jenis checkpoint didukung oleh `src/components/checkpoints/checkpoint-router.tsx`:

| `kind` | Tipe data | Catatan validasi |
|---|---|---|
| `predict-output` | `PredictOutputCheckpoint` | `expectedOutput` + `acceptedOutputs`; normalisasi baris/spasi. |
| `find-the-bug` | `FindBugCheckpoint` | `options` + `correctOptionIndex`; sertakan `fixedCode`. |
| `complete-code` | `CompleteCodeCheckpoint` | `blanks[].acceptedAnswers`; bandingkan setelah `trim().toLowerCase()`. |
| `quick-quiz` | `QuickQuizCheckpoint` | `options` + `correctIndex` + penjelasan. |
| `match-concept` | `MatchConceptCheckpoint` | `pairs` unik; kontrol native agar ramah keyboard. |
| `code-challenge` | `CodeChallengeCheckpoint` | `modelSolution`, `expectedOutput`, `rubric`. |

Aturan:

- ID unik dan stabil (misalnya `ch03-cp-1`); ID dipakai untuk menyimpan status lulus.
- Jangan membuat umpan balik sukses palsu. Validasi harus benar-benar memeriksa jawaban.
- Sertakan `explanation` yang mengajarkan, bukan sekadar menyatakan benar/salah.
- Untuk tantangan kode, jangan mengklaim hasil kompilasi; gunakan rubrik dan solusi model.

---

## 6. Menambah Soal Latihan / UAS

Bank soal berada di `src/content/assessments/`:

- `part-a.ts` — `uas-01` … `uas-20` (Modul 1–4)
- `part-b.ts` — `uas-21` … `uas-40` (Modul 5–8)
- `extra-drills.ts` — drill tambahan per bab (`drill-0n-a`, `drill-0n-b`)
- `question-bank.ts` — agregasi + helper
- `uas-comprehensive.ts` — blueprint simulasi

Ketentuan soal:

- `type`: `multiple-choice`, `predict-output`, `find-the-bug`, `complete-code`, `code-analysis`, `short-answer`, atau `implementation`.
- `sourceType`: `"original"` atau `"uas-inspired"` (wajib untuk soal yang mengadaptasi pola UAS).
- `referenceNote` harus menyebut modul/halaman atau pola UAS yang relevan.
- `modelAnswer` wajib; `rubric` wajib untuk soal non-objektif.
- `explanation` menjelaskan alasan, bukan mengulang jawaban.
- Untuk `multiple-choice`/`find-the-bug`: sediakan `options` dan `correctOptionIndex` yang valid.
- Untuk `complete-code`: sediakan `blanks[].acceptedAnswers`.
- Untuk `predict-output`: sediakan `acceptedAnswers` bila ada variasi spasi/format.

Jika mengubah komposisi simulasi, perbarui juga `UAS_COMPREHENSIVE_BLUEPRINT.composition` dan pastikan total tetap 40 soal dengan distribusi yang diinginkan. Periksa konsistensi:

```text
15 pilihan ganda · 5 prediksi output · 5 cari bug ·
5 lengkapi kode · 5 analisis/uraian · 5 implementasi = 40
```

---

## 7. State, Penyimpanan, dan Validasi

- State global ada di `src/stores/useLearningStore.ts` (Zustand + `persist`).
- Kunci penyimpanan: `pboverse-learning-state-v1`. **Jangan mengganti kunci** tanpa strategi migrasi.
- Setiap penambahan data persisten harus diperbarui di:
  1. tipe `LearningState`,
  2. nilai awal,
  3. `exportProgressJson`,
  4. `importProgressJson`,
  5. `resetAllProgress`,
  6. `ProgressExportSchema` di `src/lib/validation/progress-schema.ts`.
- Skema Zod adalah gerbang impor. Perubahan bentuk data harus tetap kompatibel atau disertai versi/migrasi.
- Jangan menambahkan panggilan jaringan; aplikasi harus tetap berfungsi offline setelah dimuat.

---

## 8. Aksesibilitas & Gerak

- Gunakan elemen semantik (`button`, `nav`, `section`, `fieldset`, `label`).
- Pastikan setiap kontrol form memiliki label yang terhubung (`htmlFor`/`id`) atau `aria-label`.
- Jangan mengandalkan warna saja untuk status benar/salah; sertakan teks/ikon.
- Fokus keyboard harus terlihat; jangan menghapus `:focus-visible`.
- Hormati `prefers-reduced-motion`. Gunakan helper di `src/lib/motion/anime-helpers.ts`; jangan memanggil Anime.js langsung tanpa guard.
- Uji layout pada 360, 390, 768, 1024, dan 1440 px. Tidak boleh ada overflow horizontal pada halaman (blok kode/tabel boleh menggulir sendiri).

---

## 9. Definition of Done

Sebuah perubahan dianggap selesai jika:

- [ ] `npx tsc --noEmit` lolos.
- [ ] `npm run lint` lolos.
- [ ] `npm run build` sukses.
- [ ] Rute yang terdampak dapat dibuka dan tidak ada error di konsol browser.
- [ ] Interaksi baru diuji: klik, keyboard, validasi jawaban, dan reset.
- [ ] Timer/refresh/persistensi diuji bila menyentuh simulasi UAS.
- [ ] Ekspor → impor → reset diuji bila menyentuh state persisten.
- [ ] Label sumber (`source-based`/`supplementary`, `original`/`uas-inspired`) benar.
- [ ] Tidak ada klaim eksekusi Java atau penilaian otomatis yang menyesatkan.
- [ ] Dokumentasi terkait (`README.md`, `CONTENT_INVENTORY.md`, `IMPLEMENTATION_STATUS.md`) diperbarui bila perlu.

---

## 10. Checklist Review Konten

Saat meninjau kontribusi konten, periksa:

1. **Akurasi:** apakah pernyataan dapat dilacak ke sumber? Apakah istilah sesuai modul?
2. **Kejelasan:** apakah penjelasan cukup untuk mahasiswa yang baru belajar?
3. **Kode:** apakah contoh valid Java? Apakah output sesuai?
4. **Integritas label:** apakah materi tambahan ditandai dengan jujur?
5. **Penilaian:** apakah kunci jawaban benar? Apakah rubrik dapat diterapkan?
6. **Bahasa:** konsisten, ringkas, dan tidak menyalin mentah tanpa konteks.
7. **Aksesibilitas:** label, fokus, dan umpan balik non-warna.

---

## 11. Pelaporan Masalah

Saat melaporkan bug, sertakan:

- rute/halaman,
- langkah reproduksi,
- perilaku yang diharapkan vs aktual,
- peramban/perangkat dan lebar layar,
- pesan konsol (bila ada),
- apakah masalah muncul setelah refresh atau setelah impor data.

Jangan menyertakan data pribadi dari ekspor JSON. Progres bersifat lokal; jika perlu, bagikan contoh JSON yang sudah dianonimkan.