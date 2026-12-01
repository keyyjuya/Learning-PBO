import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  FileCode2,
  Info,
  ListChecks,
  Timer,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert } from "@/components/ui/alert";
import { PageHeader } from "@/components/layout/page-header";
import { ExamStartButton } from "@/components/exam/exam-start-button";
import {
  UAS_COMPREHENSIVE_BLUEPRINT,
  UAS_SIMULATION_DURATION_SECONDS,
} from "@/content/assessments/uas-comprehensive";
import { UAS_QUESTIONS } from "@/content/assessments/question-bank";
import { formatDurationMinutes } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Simulasi UAS",
  description:
    "Paket simulasi UAS komprehensif 40 soal, 120 menit, mencakup Modul 1–8 dengan penilaian otomatis dan evaluasi rubrik.",
};

export default function SimulasiUasPage() {
  const totalPoints = UAS_QUESTIONS.reduce((sum, q) => sum + q.points, 0);
  const autoCount = UAS_QUESTIONS.filter((q) =>
    ["multiple-choice", "predict-output", "find-the-bug", "complete-code"].includes(q.type)
  ).length;

  return (
    <>
      <PageHeader
        eyebrow="Persiapan UAS"
        title="Simulasi UAS Komprehensif Modul 1–8"
        description={UAS_COMPREHENSIVE_BLUEPRINT.subtitle}
      >
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="default">40 soal</Badge>
          <Badge variant="secondary">
            <Timer className="h-3 w-3" aria-hidden="true" /> 120 menit
          </Badge>
          <Badge variant="accent">{totalPoints} poin total</Badge>
          <Badge variant="warm">{autoCount} soal dinilai otomatis</Badge>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <div className="space-y-6">
            <section>
              <h2 className="text-lg font-semibold text-[#17212B]">Komposisi Paket</h2>
              <div className="mt-3 overflow-x-auto rounded-lg border border-[#E5EAF0]">
                <table className="w-full min-w-[420px] border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#F8FAFC] text-left">
                      <th className="border-b border-[#E5EAF0] px-4 py-2.5 font-semibold text-[#17212B]">
                        Jenis Soal
                      </th>
                      <th className="border-b border-[#E5EAF0] px-4 py-2.5 font-semibold text-[#17212B]">
                        Jumlah
                      </th>
                      <th className="border-b border-[#E5EAF0] px-4 py-2.5 font-semibold text-[#17212B]">
                        Penilaian
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {UAS_COMPREHENSIVE_BLUEPRINT.composition.map((row) => (
                      <tr key={row.label} className="border-b border-[#EEF2F6] last:border-0">
                        <td className="px-4 py-2.5 text-[#17212B]">{row.label}</td>
                        <td className="px-4 py-2.5 font-medium text-[#315E8A]">{row.count}</td>
                        <td className="px-4 py-2.5 text-[#64748B]">{row.grading}</td>
                      </tr>
                    ))}
                    <tr className="bg-[#F8FAFC]">
                      <td className="px-4 py-2.5 font-semibold text-[#17212B]">Total</td>
                      <td className="px-4 py-2.5 font-semibold text-[#17212B]">
                        {UAS_QUESTIONS.length}
                      </td>
                      <td className="px-4 py-2.5 text-[#64748B]">
                        Durasi {formatDurationMinutes(UAS_SIMULATION_DURATION_SECONDS)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-[#17212B]">Fitur Simulasi</h2>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {[
                  { icon: Timer, text: "Timer 120 menit berbasis timestamp, tetap akurat saat refresh." },
                  { icon: ListChecks, text: "Navigasi nomor soal dan ringkasan status jawaban." },
                  { icon: ClipboardCheck, text: "Tandai soal untuk ditinjau kembali sebelum submit." },
                  { icon: CheckCircle2, text: "Jawaban tersimpan lokal secara otomatis." },
                  { icon: FileCode2, text: "Penilaian objektif otomatis + evaluasi rubrik mandiri." },
                  { icon: Info, text: "Pembahasan dan analisis penguasaan tiap bab setelah submit." },
                ].map((item) => (
                  <li
                    key={item.text}
                    className="flex items-start gap-2.5 rounded-lg border border-[#E5EAF0] bg-white p-3.5"
                  >
                    <item.icon className="mt-0.5 h-4 w-4 shrink-0 text-[#315E8A]" aria-hidden="true" />
                    <span className="text-sm leading-relaxed text-[#475569]">{item.text}</span>
                  </li>
                ))}
              </ul>
            </section>

            <Alert variant="warning">
              <p className="flex items-start gap-2">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#A66A2C]" aria-hidden="true" />
                <span>
                  <strong className="font-semibold">Integritas sumber:</strong>{" "}
                  {UAS_COMPREHENSIVE_BLUEPRINT.integrityNotice}
                </span>
              </p>
            </Alert>

            <Alert variant="info">
              <p className="flex items-start gap-2">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#315E8A]" aria-hidden="true" />
                <span>{UAS_COMPREHENSIVE_BLUEPRINT.gradingNotice}</span>
              </p>
            </Alert>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-20 lg:self-start">
            <ExamStartButton />
            <div className="rounded-lg border border-[#E5EAF0] bg-[#F8FAFC] p-5">
              <h2 className="text-sm font-semibold text-[#17212B]">Butuh pemanasan?</h2>
              <p className="mt-1.5 text-sm text-[#64748B]">
                Latih soal per bab terlebih dahulu, lalu kembali ke simulasi saat sudah siap.
              </p>
              <div className="mt-4 flex flex-col gap-2">
                <Button asChild variant="secondary" size="sm">
                  <Link href="/latihan">Buka Pusat Latihan</Link>
                </Button>
                <Button asChild variant="ghost" size="sm">
                  <Link href="/materi">Baca Materi Modul 1–8</Link>
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}