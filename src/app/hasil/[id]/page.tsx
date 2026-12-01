import type { Metadata } from "next";
import { ExamResultClient } from "@/components/exam/exam-result-client";

export const metadata: Metadata = {
  title: "Hasil Simulasi UAS",
  description: "Rincian skor, analisis penguasaan per bab, dan pembahasan jawaban simulasi UAS.",
};

export default async function HasilPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ExamResultClient resultId={id} />;
}