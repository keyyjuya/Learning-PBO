import type { Metadata } from "next";
import { UAS_QUESTIONS } from "@/content/assessments/question-bank";
import { ExamSimulationClient } from "@/components/exam/exam-simulation-client";

export const metadata: Metadata = {
  title: "Sesi Simulasi UAS",
  description: "Sesi simulasi UAS PBO 120 menit dengan 40 soal gabungan Modul 1–8.",
};

export default function MulaiSimulasiPage() {
  return <ExamSimulationClient questions={UAS_QUESTIONS} />;
}