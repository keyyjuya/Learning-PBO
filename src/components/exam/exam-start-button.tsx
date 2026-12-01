"use client";

import Link from "next/link";
import { ArrowRight, Clock, ListChecks, Play, RotateCcw, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLearningStore } from "@/stores/useLearningStore";
import { UAS_COMPREHENSIVE_BLUEPRINT } from "@/content/assessments/uas-comprehensive";
import { UAS_QUESTIONS } from "@/content/assessments/question-bank";

export function ExamStartButton() {
  const activeExamSession = useLearningStore((s) => s.activeExamSession);

  const totalPoints = UAS_QUESTIONS.reduce((sum, question) => sum + question.points, 0);

  if (activeExamSession) {
    const answered = Object.values(activeExamSession.answers).filter(
      (answer) =>
        typeof answer.selectedOptionIndex === "number" ||
        (answer.textAnswer ?? "").trim().length > 0 ||
        Object.keys(answer.blankAnswers ?? {}).length > 0
    ).length;

    return (
      <div className="overflow-hidden rounded-xl border border-[#D7E2EE] bg-white">
        <div className="border-b border-[#D7E2EE] bg-[#F1F6FA] px-5 py-3">
          <p className="flex items-center gap-2 text-sm font-semibold text-[#17212B]">
            <Timer className="h-4 w-4 text-[#315E8A]" aria-hidden="true" /> Sesi simulasi sedang
            berjalan
          </p>
        </div>
        <div className="p-5">
          <p className="text-sm text-[#64748B]">
            Anda memiliki sesi aktif dengan{" "}
            <span className="font-medium text-[#17212B]">{answered}</span> dari{" "}
            {activeExamSession.questionIds.length} soal terjawab. Waktu terus berjalan sejak sesi
            dimulai.
          </p>
          <div className="mt-3 flex items-center justify-between rounded-lg bg-[#F8FAFC] px-3 py-2 text-xs">
            <span className="text-[#64748B]">Progres jawaban</span>
            <span className="font-medium text-[#315E8A]">
              {Math.round((answered / activeExamSession.questionIds.length) * 100)}%
            </span>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button asChild>
              <Link href="/simulasi-uas/mulai">
                <Play className="h-4 w-4" aria-hidden="true" /> Lanjutkan Simulasi
              </Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/progres">
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Lihat Progres
              </Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-[#D7E2EE] bg-white shadow-[0_20px_50px_-40px_rgba(23,33,43,0.5)]">
      <div className="border-b border-[#D7E2EE] bg-[#F1F6FA] px-5 py-3">
        <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#315E8A]">
          <Play className="h-3.5 w-3.5" aria-hidden="true" /> Siap dimulai
        </p>
      </div>
      <div className="p-5">
        <p className="text-sm font-semibold text-[#17212B]">
          Siap memulai simulasi {UAS_COMPREHENSIVE_BLUEPRINT.durationMinutes} menit?
        </p>
        <p className="mt-1.5 text-sm text-[#64748B]">
          Timer mulai berjalan saat Anda menekan tombol. Jawaban tersimpan otomatis di browser
          sehingga aman jika halaman di-refresh.
        </p>

        <dl className="mt-4 grid grid-cols-3 gap-2">
          {[
            { icon: ListChecks, label: "Soal", value: String(UAS_QUESTIONS.length) },
            { icon: Clock, label: "Menit", value: "120" },
            { icon: Timer, label: "Poin", value: String(totalPoints) },
          ].map((stat) => (
            <div key={stat.label} className="rounded-lg border border-[#E5EAF0] bg-[#F8FAFC] p-2.5">
              <stat.icon className="h-3.5 w-3.5 text-[#315E8A]" aria-hidden="true" />
              <p className="mt-1 text-sm font-semibold text-[#17212B]">{stat.value}</p>
              <p className="text-[10px] text-[#64748B]">{stat.label}</p>
            </div>
          ))}
        </dl>

        <Button asChild className="mt-4 w-full">
          <Link href="/simulasi-uas/mulai">
            <Play className="h-4 w-4" aria-hidden="true" /> Mulai Simulasi Sekarang
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
        <p className="mt-2 text-center text-[11px] text-[#94A3B8]">
          Pastikan Anda siap mengerjakan selama 120 menit.
        </p>
      </div>
    </div>
  );
}