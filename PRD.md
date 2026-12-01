# PBOVERSE
## Product Requirements Document (PRD)

**Product:** PBOVERSE — Interactive PBO Learning Platform  
**Version:** 1.0.0  
**Platform:** Responsive Web Application  
**Architecture:** Frontend Only  
**Primary Language:** Indonesian  
**Subject:** Pemrograman Berorientasi Objek (Java)

---

# 1. Product Overview

## 1.1 Background

PBOVERSE merupakan platform pembelajaran digital interaktif yang dirancang untuk membantu praktikan memahami kembali materi Pemrograman Berorientasi Objek (PBO) Modul 1–8 sekaligus mempersiapkan diri menghadapi Ujian Akhir Semester (UAS).

Platform ini menggabungkan konsep buku rangkuman digital dengan pengalaman belajar interaktif.

Tidak hanya menyajikan penjelasan teori, PBOVERSE menyediakan:
- Rangkuman materi setiap modul.
- Contoh implementasi Java.
- Pembahasan kode secara bertahap.
- Pertanyaan interaktif di sela materi.
- Tebak output program.
- Debugging challenge.
- Mini quiz.
- Latihan soal per bab.
- Bank soal gabungan Modul 1–8.
- Simulasi UAS.
- Kunci jawaban dan pembahasan.
- Progress pembelajaran.

PBOVERSE harus memberikan pengalaman seperti membaca buku belajar modern yang dilengkapi fitur interaktif.

## 1.2 Vision

Menjadi platform belajar PBO yang membantu praktikan memahami konsep pemrograman melalui penjelasan yang terstruktur, visualisasi, praktik langsung, dan evaluasi mandiri.

## 1.3 Product Goals

1. Mengintegrasikan seluruh materi Modul 1–8 ke dalam satu platform.
2. Menyediakan rangkuman materi yang mudah dipahami.
3. Membantu praktikan memahami implementasi konsep PBO menggunakan Java.
4. Meningkatkan keterlibatan melalui interaksi pembelajaran.
5. Menyediakan latihan dengan karakteristik yang mengacu pada referensi UAS.
6. Mengukur kesiapan praktikan melalui evaluasi akhir.
7. Menyediakan platform yang dapat digunakan secara gratis tanpa backend.

---

# 2. Target Users

| Pengguna | Kebutuhan |
|---|---|
| Praktikan | Memahami kembali materi Modul 1–8 |
| Mahasiswa | Mempersiapkan UAS |
| Pembelajar mandiri | Belajar Java dan PBO secara terstruktur |
| Asisten praktikum | Referensi pembelajaran dan latihan |

---

# 3. Product Scope

## 3.1 Included Features

- Interactive learning book.
- Eight learning chapters.
- Java code examples.
- Interactive checkpoints.
- Question bank.
- Chapter exercises.
- Comprehensive UAS preparation.
- Timed exam simulation.
- Answer explanations.
- Learning progress tracking.
- Bookmark functionality.
- Local data persistence.
- Responsive interface.

## 3.2 Excluded Features

PBOVERSE menggunakan arsitektur frontend-only.

Tidak termasuk:
- Backend API.
- Server-side database.
- Authentication.
- User management.
- Online leaderboard.
- Admin dashboard berbasis server.
- AI API integration.
- Paid API dependencies.
- Cloud synchronization.

Seluruh fitur inti harus dapat digunakan tanpa konfigurasi server atau API key.

---

# 4. Learning Curriculum

Platform terdiri dari delapan chapter utama.

| Chapter | Materi |
|---|---|
| 01 | Pengenalan Java dan Dasar Pemrograman |
| 02 | Konsep Dasar Pemrograman Berorientasi Objek |
| 03 | Enkapsulasi dan Access Modifier |
| 04 | Inheritance (Pewarisan) |
| 05 | Polymorphism (Polimorfisme) |
| 06 | Abstract Class dan Interface |
| 07 | Relasi Antarobjek (Association, Aggregation, dan Composition) |
| 08 | Penanganan Kesalahan dan Java IO |

Seluruh materi harus mengikuti isi PDF modul asli.

Jangan mengubah urutan pembelajaran atau menambahkan materi seolah-olah berasal dari modul apabila tidak ditemukan dalam sumber.

## 4.1 Chapter Structure

Setiap chapter memiliki struktur:

1. Chapter introduction.
2. Learning objectives.
3. Concept overview.
4. Main learning materials.
5. Important terminology.
6. Java code examples.
7. Code walkthrough.
8. Visual concept explanation.
9. Common mistakes.
10. Interactive checkpoint.
11. Practice questions.
12. Chapter summary.
13. Chapter assessment.

## 4.2 Learning Objectives

Setiap bab harus memiliki tujuan pembelajaran yang spesifik.

Contoh:
- Memahami konsep yang dibahas.
- Mengenali penerapannya dalam Java.
- Mampu membaca source code.
- Mampu memprediksi hasil eksekusi.
- Mampu menemukan kesalahan implementasi.

Tujuan setiap bab harus disesuaikan dengan materi sumber.

---

# 5. Interactive Learning System

PBOVERSE tidak boleh menjadi website pembaca PDF biasa.

Interaksi harus menjadi bagian dari proses belajar.

## 5.1 Predict the Output

Praktikan diberikan potongan source code Java dan diminta menentukan output program.

Fitur:
- Code snippet.
- Pilihan jawaban atau input jawaban.
- Submit answer.
- Correct/incorrect feedback.
- Expected output.
- Detailed explanation.
- Retry.

## 5.2 Find the Bug

Praktikan diminta menemukan kesalahan dalam kode.

Fitur:
- Source code dengan kesalahan yang disengaja.
- Identifikasi kesalahan.
- Petunjuk.
- Corrected code.
- Explanation.

## 5.3 Complete the Code

Praktikan diminta melengkapi bagian kode yang kosong.

Contoh:
- Access modifier.
- Constructor.
- Method declaration.
- Getter dan setter.
- Keyword inheritance.
- Method overriding.

Sesuaikan tantangan dengan materi bab.

## 5.4 Quick Quiz

Pertanyaan singkat di antara penjelasan materi.

Tujuan:
- Menguji pemahaman.
- Mengembalikan fokus praktikan.
- Memperkuat konsep yang baru dipelajari.

Setiap quiz harus memiliki pembahasan.

## 5.5 Match the Concept

Praktikan mencocokkan:
- Istilah.
- Definisi.
- Potongan kode.
- Fungsi suatu konsep.

Sediakan alternatif interaksi berbasis keyboard.

## 5.6 Code Challenge

Praktikan diberikan permasalahan sederhana dan diminta menyusun solusi menggunakan Java.

Jika tidak tersedia runtime Java yang benar-benar berjalan, gunakan mode latihan kode dan evaluasi berbasis jawaban atau rubrik. Jangan menampilkan hasil kompilasi palsu.

---

# 6. Java Code Practice

Sediakan area khusus untuk membaca dan berlatih menulis Java.

Fitur:
- Syntax highlighting.
- Line numbers.
- Editable code.
- Copy code.
- Reset code.
- Sample snippets.
- Code explanation.
- Output prediction.

Gunakan Monaco Editor.

### Java Runtime Policy

Tidak boleh mengklaim bahwa kode berhasil dijalankan apabila tidak terdapat Java runtime yang benar-benar aktif.

MVP tidak mewajibkan backend atau compiler API eksternal.

Apabila runtime Java berbasis browser belum tersedia, gunakan label **Code Practice** atau **Code Preview**, bukan Run Java.

---

# 7. UAS Preparation Center

Halaman khusus untuk persiapan UAS.

## 7.1 Question Bank

Sediakan kumpulan soal berdasarkan Modul 1–8.

Jenis soal:
- Multiple choice.
- Predict output.
- Code completion.
- Debugging.
- Code analysis.
- Conceptual explanation.
- Java implementation.

Setiap soal wajib memiliki:
- Pertanyaan.
- Tingkat kesulitan.
- Bab terkait.
- Jawaban.
- Pembahasan.
- Referensi materi.
- Jenis sumber soal.

## 7.2 UAS Reference Adaptation

Gunakan dokumen UAS PBO 2025/2026 sebagai referensi karakteristik soal.

Pola yang dapat dijadikan acuan meliputi:
- Enkapsulasi dan access modifier.
- Getter, setter, dan validasi atribut.
- Inheritance dan overriding.
- Analisis serta perbaikan source code.
- Upcasting dan downcasting.
- Dynamic method dispatch.
- instanceof.
- ArrayList.
- Exception handling.
- Prediksi output program.

Soal baru harus diberi label latihan adaptasi UAS, bukan diklaim sebagai soal resmi.

## 7.3 Comprehensive Assessment

Sediakan satu paket evaluasi gabungan Modul 1–8.

Target awal:

| Jenis Soal | Jumlah |
|---|---:|
| Pilihan ganda | 15 |
| Prediksi output | 5 |
| Debugging | 5 |
| Code completion | 5 |
| Uraian konsep | 5 |
| Implementasi kode | 5 |
| **Total** | **40** |

Jumlah dan bobot dapat disesuaikan berdasarkan cakupan materi.

## 7.4 Exam Simulation

Fitur:
- Timer 120 menit.
- Navigasi nomor soal.
- Tandai soal.
- Simpan jawaban lokal.
- Konfirmasi submit.
- Hasil evaluasi.
- Pembahasan setelah submit.
- Analisis penguasaan setiap bab.

Penilaian:
- Pilihan ganda: otomatis.
- Prediksi output: exact match atau accepted answers.
- Code completion: validasi jawaban.
- Uraian: rubrik evaluasi.
- Implementasi: rubrik atau test case jika runtime tersedia.

Jangan mengklaim penilaian otomatis untuk jawaban esai yang belum memiliki evaluator.

---

# 8. Progress Tracking

Progress belajar disimpan secara lokal.

Data:
- Chapter completion.
- Quiz scores.
- Exercise attempts.
- Exam history.
- Bookmarked content.
- Learning statistics.

Gunakan LocalStorage atau IndexedDB sesuai kebutuhan.

Sediakan:
- Reset progress.
- Export progress.
- Import progress.
- Konfirmasi sebelum menghapus data.

Berikan informasi bahwa progres hanya tersimpan di browser/perangkat pengguna dan tidak disinkronkan ke cloud.

---

# 9. Application Pages

| Route | Page |
|---|---|
| `/` | Landing Page |
| `/materi` | Learning Chapters |
| `/materi/[slug]` | Chapter Reader |
| `/latihan` | Practice Center |
| `/latihan/[slug]` | Chapter Exercises |
| `/simulasi-uas` | Exam Center |
| `/simulasi-uas/mulai` | Exam Simulation |
| `/hasil/[id]` | Exam Result |
| `/progres` | Learning Progress |
| `/tentang` | About |

---

# 10. UI/UX Direction

## 10.1 Design Philosophy

**Editorial Learning Experience**

PBOVERSE harus terlihat seperti buku belajar digital modern yang dipadukan dengan workspace pemrograman.

Karakter visual:
- Clean.
- Minimal.
- Bright.
- Academic.
- Elegant.
- Developer-friendly.
- Comfortable for long reading sessions.

Background utama wajib putih.

Hindari tampilan dashboard generik dan elemen visual yang tidak memiliki fungsi.

## 10.2 Color Palette

Gunakan palet warna pada `DESIGN_SYSTEM.md`.

Prinsip:
- White sebagai warna dominan.
- Neutral gray sebagai pendukung.
- Muted blue sebagai warna utama.
- Muted teal sebagai aksen sekunder.
- Status colors hanya untuk feedback.

Tidak menggunakan neon atau rainbow gradient.

## 10.3 Responsive Design

Dukungan:
- Desktop.
- Laptop.
- Tablet.
- Smartphone.

Prioritaskan kenyamanan membaca dan navigasi.

---

# 11. Motion and Animation

Gunakan Anime.js untuk animasi yang membantu pengalaman belajar.

Contoh:
- Chapter transition.
- Progress animation.
- Quiz feedback.
- Reveal section.
- Expand/collapse navigation.
- Small interaction feedback.

Animasi tidak boleh mengganggu pembacaan materi.

Hormati preferensi `prefers-reduced-motion`.

---

# 12. Technology Stack

| Technology | Purpose |
|---|---|
| React | UI framework |
| Next.js | Application framework |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| shadcn/ui | UI components |
| Anime.js | Animations |
| Monaco Editor | Code editor |
| Lucide React | Icons |
| Zustand | State management |
| Zod | Data validation |
| React Markdown / MDX | Learning content |
| Mermaid | Concept diagrams |
| Recharts | Progress visualization |

Pilih Next.js sebagai framework utama. Jangan menggabungkan framework yang memiliki fungsi tumpang tindih.

Gunakan dependency hanya ketika diperlukan.

---

# 13. Performance and Accessibility

- Responsive layout.
- Semantic HTML.
- Keyboard accessibility.
- Visible focus indicators.
- Accessible labels.
- Readable code blocks.
- No unnecessary animations.
- Optimized assets.
- No horizontal overflow on mobile.
- Appropriate text contrast.
- Reduced motion support.

---

# 14. Development Roadmap

### Phase 1 — Foundation
Setup project, dependencies, design system, routing, and responsive layout.

### Phase 2 — Learning Experience
Implement chapter reader and verified content for Modules 1–8.

### Phase 3 — Interactive Learning
Implement quiz, output prediction, debugging, and code completion.

### Phase 4 — UAS Center
Implement question bank, comprehensive assessment, timer, and result analysis.

### Phase 5 — Progress System
Implement local persistence, bookmarks, history, and export/import.

### Phase 6 — Final Polish
Responsive testing, accessibility, performance, and functional testing.

---

# 15. Acceptance Criteria

- [ ] Eight chapters available.
- [ ] Content verified against original PDFs.
- [ ] Every chapter has learning objectives.
- [ ] Every chapter includes Java examples.
- [ ] Every chapter has interactive checkpoints.
- [ ] Practice questions cover Modules 1–8.
- [ ] Questions include answer keys and explanations.
- [ ] UAS simulation works.
- [ ] Timer works correctly.
- [ ] Answers persist during exam sessions.
- [ ] Exam results are displayed correctly.
- [ ] Progress persists after page refresh.
- [ ] Export/import progress works.
- [ ] No backend required.
- [ ] No paid API required.
- [ ] No fake Java execution.
- [ ] White-first design applied consistently.
- [ ] Responsive across devices.
- [ ] All visible buttons and links work.

---

# 16. Definition of Done

PBOVERSE is considered complete when a student can:

1. Open the platform.
2. Study all eight PBO chapters.
3. Read and understand Java examples.
4. Complete interactive learning checkpoints.
5. Practice questions from every chapter.
6. Take a comprehensive timed UAS simulation.
7. Review answer keys and explanations.
8. See learning progress.
9. Continue learning after refreshing the browser.

The final product must prioritize educational value, content accuracy, usability, and functional completeness over decorative visuals.