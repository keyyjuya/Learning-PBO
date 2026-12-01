import type { Metadata } from "next";
import { Suspense } from "react";
import { ExamResultClient } from "@/components/exam/exam-result-client";

export const metadata: Metadata = {
  title: "Hasil Simulasi UAS",
  description:
    "Rincian skor, analisis penguasaan per bab, dan pembahasan jawaban simulasi UAS.",
};

export default function HasilPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1280px] px-4 py-16 text-center sm:px-6">
          <p className="text-sm text-[#64748B]">Memuat hasil simulasi...</p>
        </div>
      }
    >
      <ExamResultClient />
    </Suspense>
  );
}