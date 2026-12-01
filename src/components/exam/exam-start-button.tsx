"use client";

import Link from "next/link";
import { ArrowRight, Play, RotateCcw, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLearningStore } from "@/stores/useLearningStore";
import { UAS_COMPREHENSIVE_BLUEPRINT } from "@/content/assessments/uas-comprehensive";

export function ExamStartButton() {
  const activeExamSession = useLearningStore((s) => s.activeExamSession);

  if (activeExamSession) {
    const answered = Object.values(activeExamSession.answers).filter(
      (a) =>
        typeof a.selectedOptionIndex === "number" ||
        (a.textAnswer ?? "").trim().length > 0 ||
        Object.keys(a.blankAnswers ?? {}).length > 0
    ).length;

    return (
      <div className="rounded-lg border border-[#D7E2EE] bg-white p-5">
        <p className="flex items-center gap-2 text-sm font-semibold text-[#17212B]">
          <Timer className="h-4 w-4 text-[#315E8A]" aria-hidden="true" /> Sesi simulasi sedang
          berjalan
        </p>
        <p className="mt-1.5 text-sm text-[#64748B]">
          Anda memiliki sesi aktif dengan {answered} dari {activeExamSession.questionIds.length} soal
          terjawab. Waktu terus berjalan sejak sesi dimulai.
        </p>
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
    );
  }

  return (
    <div className="rounded-lg border border-[#D7E2EE] bg-white p-5">
      <p className="text-sm font-semibold text-[#17212B]">
        Siap memulai simulasi {UAS_COMPREHENSIVE_BLUEPRINT.durationMinutes} menit?
      </p>
      <p className="mt-1.5 text-sm text-[#64748B]">
        Timer mulai berjalan saat Anda menekan tombol. Jawaban tersimpan otomatis di browser
        sehingga aman jika halaman di-refresh.
      </p>
      <Button asChild className="mt-4">
        <Link href="/simulasi-uas/mulai">
          <Play className="h-4 w-4" aria-hidden="true" /> Mulai Simulasi Sekarang
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </Button>
    </div>
  );
}