import { UAS_QUESTIONS } from "./question-bank";

export const UAS_SIMULATION_DURATION_SECONDS = 120 * 60; // 120 menit

export const UAS_COMPREHENSIVE_BLUEPRINT = {
  id: "uas-pbo-2026-comprehensive",
  title: "Simulasi UAS Komprehensif PBO (Modul 1–8)",
  subtitle:
    "Paket evaluasi terstruktur 40 soal yang mencakup seluruh capaian Modul 1–8 serta latihan adaptasi pola UAS PBO 2025/2026.",
  durationMinutes: 120,
  durationSeconds: UAS_SIMULATION_DURATION_SECONDS,
  questionIds: UAS_QUESTIONS.map((q) => q.id),
  composition: [
    { label: "Pilihan Ganda", count: 15, grading: "Penilaian otomatis" },
    { label: "Prediksi Output", count: 5, grading: "Penilaian otomatis" },
    { label: "Debugging / Cari Bug", count: 5, grading: "Penilaian otomatis" },
    { label: "Lengkapi Kode", count: 5, grading: "Validasi blank otomatis" },
    { label: "Analisis Kode & Uraian Konsep", count: 5, grading: "Evaluasi mandiri berbasis rubrik" },
    { label: "Implementasi Kode Java", count: 5, grading: "Evaluasi mandiri berbasis rubrik" },
  ],
  integrityNotice:
    "Soal bertanda 'Latihan Adaptasi UAS' disusun dari pola konseptual dokumen referensi UAS PBO 2025/2026 untuk keperluan latihan dan bukan merupakan naskah soal resmi ujian.",
  gradingNotice:
    "Soal objektif (30 soal) dinilai otomatis oleh sistem, sedangkan soal uraian dan implementasi kode (10 soal) dievaluasi menggunakan rubrik dan solusi acuan tanpa mengklaim eksekusi compiler Java otomatis.",
};
