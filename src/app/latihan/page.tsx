import type { Metadata } from "next";
import { ALL_QUESTIONS } from "@/content/assessments/question-bank";
import { PageHeader } from "@/components/layout/page-header";
import { PracticeCenterClient } from "@/components/practice/practice-center-client";

export const metadata: Metadata = {
  title: "Pusat Latihan",
  description:
    "Bank soal Modul 1–8 dengan filter bab, jenis soal, dan tingkat kesulitan beserta pembahasan lengkap.",
};

export default function LatihanPage() {
  return (
    <>
      <PageHeader
        eyebrow="Latihan"
        title="Pusat Latihan Soal"
        description="Pilih bab, jenis soal, dan tingkat kesulitan. Setiap soal menyertakan kunci jawaban, pembahasan, dan referensi materi. Soal bertanda 'Latihan Adaptasi UAS' disusun dari pola dokumen referensi UAS."
      />
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
        <PracticeCenterClient questions={ALL_QUESTIONS} />
      </div>
    </>
  );
}
