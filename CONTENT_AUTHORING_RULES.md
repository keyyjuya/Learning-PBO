# PBOVERSE — CONTENT AUTHORING RULES

## 1. Purpose

Dokumen ini menjadi pedoman penyusunan seluruh konten pembelajaran PBOVERSE berdasarkan delapan modul PBO asli dan dokumen referensi UAS.

Tujuan utamanya adalah memastikan:
- Akurasi materi.
- Konsistensi penjelasan.
- Kesesuaian dengan modul.
- Kualitas latihan soal.
- Pembahasan yang mudah dipahami.
- Pengalaman belajar yang interaktif.

---

# 2. Source of Truth

Gunakan dokumen berikut sebagai sumber utama:

1. Modul 1 — Pengenalan Java dan Dasar Pemrograman.
2. Modul 2 — Konsep Dasar Pemrograman Berorientasi Objek.
3. Modul 3 — Enkapsulasi dan Access Modifier.
4. Modul 4 — Inheritance (Pewarisan).
5. Modul 5 — Polymorphism (Polimorfisme).
6. Modul 6 — Abstract Class dan Interface.
7. Modul 7 — Relasi Antarobjek (Association, Aggregation, dan Composition).
8. Modul 8 — Penanganan Kesalahan dan Java IO.
9. UAS PBO 2025/2026 sebagai referensi karakteristik soal.

Jangan menggunakan judul modul sebagai satu-satunya dasar untuk membuat seluruh isi materi.

Baca dan verifikasi isi setiap PDF terlebih dahulu.

---

# 3. Content Integrity

Setiap konten harus dibedakan menjadi:

### A. Source-based Material
Materi yang benar-benar dirangkum dari modul asli.

### B. Supplementary Explanation
Penjelasan tambahan untuk membantu pemahaman.

### C. UAS-inspired Practice
Soal baru yang dibuat berdasarkan karakteristik atau kompetensi dalam referensi UAS.

### D. Original Practice
Soal orisinal yang dibuat untuk memperkuat pemahaman.

Jangan menyebut soal buatan sebagai soal resmi UAS.

Jangan mengarang kutipan, nomor halaman, contoh kode, atau definisi dari modul.

Jika sumber tidak mendukung suatu informasi, jangan mengklaim informasi tersebut berasal dari modul.

---

# 4. Chapter Authoring Template

Setiap chapter wajib mengikuti struktur berikut:

## Chapter Title

### 1. Introduction
Pengantar singkat tentang materi.

### 2. Learning Objectives
Tujuan pembelajaran yang dapat diukur.

### 3. Concept Overview
Gambaran konsep utama.

### 4. Main Learning Material
Penjelasan materi secara sistematis.

### 5. Important Terminology
Istilah penting dan definisinya.

### 6. Java Implementation
Contoh kode Java yang relevan.

### 7. Code Walkthrough
Penjelasan kode secara bertahap.

### 8. Common Mistakes
Kesalahan pemahaman atau implementasi yang perlu dihindari.

### 9. Interactive Checkpoint
Pertanyaan interaktif untuk menguji pemahaman.

### 10. Practice Questions
Latihan soal berdasarkan materi.

### 11. Answer Key and Explanation
Jawaban beserta alasan teknis.

### 12. Chapter Summary
Rangkuman poin penting.

### 13. Source Reference
Nama modul dan halaman sumber jika tersedia.

---

# 5. Writing Style

Gunakan bahasa Indonesia yang:
- Jelas.
- Natural.
- Akademis tetapi tidak kaku.
- Mudah dipahami praktikan.
- Konsisten menggunakan istilah Java dan PBO.

Hindari:
- Penjelasan bertele-tele.
- Definisi tanpa contoh.
- Istilah teknis tanpa penjelasan.
- Pengulangan informasi.
- Materi yang tidak relevan dengan tujuan pembelajaran.

Gunakan contoh sederhana sebelum masuk ke implementasi yang lebih kompleks.

---

# 6. Java Code Standards

Semua contoh kode harus:

1. Menggunakan sintaks Java yang benar.
2. Memiliki penamaan class dan method yang jelas.
3. Menggunakan indentation konsisten.
4. Menyertakan output apabila relevan.
5. Memiliki penjelasan perilaku kode.
6. Memiliki konteks pembelajaran.
7. Diverifikasi sebelum dipublikasikan.

Untuk kode yang sengaja salah dalam latihan debugging, tandai sebagai intentional error.

Jangan mencampur kode yang salah dan kode solusi tanpa penjelasan.

---

# 7. Interactive Question Standards

Setiap pertanyaan harus memiliki:

- ID unik.
- Chapter terkait.
- Tipe soal.
- Tingkat kesulitan.
- Pertanyaan.
- Kode jika diperlukan.
- Jawaban.
- Pembahasan.
- Learning objective.
- Source classification.

## Question Types

### Predict Output
Menguji kemampuan membaca dan memahami hasil eksekusi Java.

### Find the Bug
Menguji kemampuan mengidentifikasi kesalahan kode.

### Complete the Code
Menguji pemahaman sintaks dan struktur program.

### Multiple Choice
Menguji pemahaman konsep.

### Code Analysis
Menguji kemampuan menganalisis source code.

### Short Answer
Menguji kemampuan menjelaskan konsep dengan bahasa sendiri.

### Implementation
Menguji kemampuan menyusun solusi Java.

---

# 8. Question Quality Standards

Soal harus:
- Memiliki tujuan pembelajaran jelas.
- Tidak ambigu.
- Relevan dengan materi.
- Memiliki jawaban yang dapat dipertanggungjawabkan.
- Memiliki pembahasan.
- Tidak sekadar mengulang pertanyaan lain.

Untuk pilihan ganda:
- Gunakan satu jawaban paling tepat kecuali dinyatakan multi-select.
- Distraktor harus masuk akal.
- Jangan membuat opsi yang membingungkan karena perbedaan redaksi yang tidak penting.

Untuk prediksi output:
- Pastikan output benar-benar sesuai dengan kode.

Untuk debugging:
- Jelaskan penyebab dan perbaikan.

Untuk uraian:
- Sediakan poin jawaban dan rubrik penilaian.

---

# 9. UAS Preparation Standards

Gunakan referensi UAS sebagai dasar untuk mengenali karakteristik pertanyaan.

Latihan harus melatih:
- Pemahaman konsep.
- Pembacaan kode.
- Prediksi output.
- Identifikasi kesalahan.
- Melengkapi kode.
- Implementasi Java.
- Penjelasan teknis.

Jangan mengasumsikan bahwa format UAS mendatang akan identik dengan dokumen referensi.

Setiap soal adaptasi harus memiliki label:

`UAS-inspired practice`

Setiap soal orisinal harus memiliki label:

`Original practice`

---

# 10. Difficulty Classification

Gunakan tiga tingkatan:

### Easy
Menguji pengertian dasar dan pengenalan sintaks.

### Medium
Menguji penerapan konsep dan analisis kode sederhana.

### Hard
Menguji kombinasi beberapa konsep, analisis mendalam, atau implementasi.

Tingkat kesulitan harus ditentukan berdasarkan kompetensi yang diuji, bukan panjang pertanyaan.

---

# 11. Content Validation

Sebelum materi dipublikasikan, lakukan pengecekan:

- [ ] Sesuai dengan modul sumber.
- [ ] Terminologi benar.
- [ ] Tidak ada informasi yang dikarang.
- [ ] Contoh Java benar.
- [ ] Output telah diverifikasi.
- [ ] Penjelasan mudah dipahami.
- [ ] Pertanyaan tidak ambigu.
- [ ] Jawaban sesuai dengan pembahasan.
- [ ] Sumber dicantumkan.
- [ ] Label soal sudah benar.

---

# 12. Content Metadata

Gunakan struktur metadata konsisten.

Contoh:

```json
{
  "id": "chapter-03",
  "title": "Enkapsulasi dan Access Modifier",
  "sourceFile": "Modul 3 - Enkapsulasi dan Access Modifier.pdf",
  "sourcePages": [],
  "learningObjectives": [],
  "sections": [],
  "questions": [],
  "needsVerification": false
}
```

Contoh metadata soal:

```json
{
  "id": "ch03-question-001",
  "chapterId": "chapter-03",
  "type": "predict-output",
  "difficulty": "medium",
  "sourceType": "uas-inspired",
  "question": "Apa output dari kode berikut?",
  "code": "/* Java code */",
  "correctAnswer": "Expected output",
  "explanation": "Detailed explanation",
  "learningObjective": "Memahami konsep yang diuji"
}
```

Jangan menggunakan contoh placeholder sebagai konten final.

---

# 13. Final Content Principle

PBOVERSE bukan sekadar kumpulan definisi dan soal.

Setiap materi harus membantu praktikan menjawab tiga pertanyaan:

1. Apa konsep yang sedang dipelajari?
2. Bagaimana konsep tersebut diterapkan dalam Java?
3. Bagaimana cara mengenali dan menyelesaikan soal yang berkaitan dengan konsep tersebut?

**Prioritas utama: materi akurat, penjelasan mudah dipahami, contoh relevan, dan latihan yang benar-benar membantu persiapan UAS.**