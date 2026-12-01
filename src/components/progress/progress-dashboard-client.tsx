"use client";

import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  FileText,
  History,
  Target,
  Trophy,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ALL_CHAPTERS } from "@/content/chapters";
import { useLearningStore } from "@/stores/useLearningStore";
import { ExportImportControls } from "@/components/progress/export-import-controls";

const TOTAL_CHECKPOINTS = ALL_CHAPTERS.reduce(
  (sum, chapter) => sum + chapter.checkpoints.length,
  0
);

export function ProgressDashboardClient() {
  const hasHydrated = useLearningStore((s) => s.hasHydrated);
  const completedChapters = useLearningStore((s) => s.completedChapters);
  const completedCheckpoints = useLearningStore((s) => s.completedCheckpoints);
  const practiceAttempts = useLearningStore((s) => s.practiceAttempts);
  const bookmarkedChapters = useLearningStore((s) => s.bookmarkedChapters);
  const examHistory = useLearningStore((s) => s.examHistory);

  if (!hasHydrated) {
    return (
      <div className="py-12 text-center text-sm text-[#64748B]">Memuat progres belajar…</div>
    );
  }

  const passedCheckpointCount = Object.values(completedCheckpoints).filter(Boolean).length;
  const practiceList = Object.values(practiceAttempts);
  const practiceCorrect = practiceList.filter((a) => a.isCorrect === true).length;
  const practiceWrong = practiceList.filter((a) => a.isCorrect === false).length;
  const practiceGraded = practiceCorrect + practiceWrong;
  const practiceAccuracy =
    practiceGraded > 0 ? Math.round((practiceCorrect / practiceGraded) * 100) : 0;

  const chapterStats = ALL_CHAPTERS.map((chapter) => {
    const chapterAttempts = practiceList.filter((a) => a.chapterId === chapter.id);
    const correct = chapterAttempts.filter((a) => a.isCorrect === true).length;
    const graded = chapterAttempts.filter((a) => a.isCorrect !== null).length;
    const checkpointsPassed = chapter.checkpoints.filter(
      (c) => completedCheckpoints[c.id]
    ).length;
    return {
      chapter,
      attempts: chapterAttempts.length,
      correct,
      graded,
      checkpointsPassed,
      accuracy: graded > 0 ? Math.round((correct / graded) * 100) : null,
      isCompleted: completedChapters.includes(chapter.id),
    };
  });

  const weakAreas = chapterStats
    .filter((stat) => stat.accuracy !== null && stat.graded >= 2 && stat.accuracy < 70)
    .sort((a, b) => (a.accuracy ?? 0) - (b.accuracy ?? 0));

  const bestExam = examHistory.reduce<number | null>(
    (best, result) =>
      best === null ? result.percentageAuto : Math.max(best, result.percentageAuto),
    null
  );

  return (
    <div className="space-y-8">
      {/* Overview stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            icon: BookOpen,
            label: "Bab selesai",
            value: `${completedChapters.length}/${ALL_CHAPTERS.length}`,
            hint: "Tandai bab selesai dari halaman materi",
          },
          {
            icon: CheckCircle2,
            label: "Checkpoint lulus",
            value: `${passedCheckpointCount}/${TOTAL_CHECKPOINTS}`,
            hint: "Checkpoint interaktif di tiap bab",
          },
          {
            icon: ClipboardList,
            label: "Latihan dikerjakan",
            value: String(practiceList.length),
            hint: `Akurasi ${practiceAccuracy}% dari ${practiceGraded} soal dinilai`,
          },
          {
            icon: Trophy,
            label: "Simulasi UAS",
            value: String(examHistory.length),
            hint:
              bestExam === null
                ? "Belum ada simulasi"
                : `Skor objektif terbaik ${bestExam}%`,
          },
        ].map((stat) => (
          <div key={stat.label} className="rounded-lg border border-[#E5EAF0] bg-white p-4">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[#F1F6FA] text-[#315E8A]">
              <stat.icon className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
            <p className="mt-3 text-2xl font-semibold text-[#17212B]">{stat.value}</p>
            <p className="text-sm font-medium text-[#17212B]">{stat.label}</p>
            <p className="mt-0.5 text-xs text-[#94A3B8]">{stat.hint}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        {/* Chapter completion */}
        <section className="rounded-lg border border-[#E5EAF0] bg-white p-5">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-[#17212B]">
            <BarChart3 className="h-4 w-4 text-[#315E8A]" aria-hidden="true" /> Penyelesaian Bab &
            Checkpoint
          </h2>
          <div className="mt-4 space-y-3">
            {chapterStats.map((stat) => {
              const checkpointPct = Math.round(
                (stat.checkpointsPassed / stat.chapter.checkpoints.length) * 100
              );
              return (
                <div key={stat.chapter.id}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Link
                      href={`/materi/${stat.chapter.slug}`}
                      className="text-sm text-[#17212B] hover:text-[#315E8A]"
                    >
                      Modul {stat.chapter.number} — {stat.chapter.title}
                    </Link>
                    <div className="flex items-center gap-2">
                      {stat.isCompleted ? <Badge variant="success">Selesai</Badge> : null}
                      <span className="text-xs text-[#64748B]">
                        {stat.checkpointsPassed}/{stat.chapter.checkpoints.length}
                      </span>
                    </div>
                  </div>
                  <Progress value={checkpointPct} className="mt-1.5" />
                </div>
              );
            })}
          </div>
        </section>

        {/* Weak areas + bookmarks */}
        <div className="space-y-6">
          <section className="rounded-lg border border-[#E5EAF0] bg-white p-5">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-[#17212B]">
              <Target className="h-4 w-4 text-[#A66A2C]" aria-hidden="true" /> Area yang Perlu
              Diperkuat
            </h2>
            {weakAreas.length === 0 ? (
              <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                Belum ada data latihan yang cukup untuk menganalisis kelemahan. Kerjakan beberapa
                soal per bab di Pusat Latihan.
              </p>
            ) : (
              <ul className="mt-3 space-y-2.5">
                {weakAreas.slice(0, 3).map((stat) => (
                  <li key={stat.chapter.id}>
                    <Link
                      href={`/latihan/${stat.chapter.slug}`}
                      className="flex items-center justify-between gap-2 rounded-md border border-[#ECD9C4] bg-[#FDF7F0] px-3 py-2 text-sm text-[#7A4E1E] hover:border-[#A66A2C]"
                    >
                      <span>Modul {stat.chapter.number}</span>
                      <span className="text-xs">
                        akurasi {stat.accuracy}% <ArrowRight className="inline h-3 w-3" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            <Button asChild variant="ghost" size="sm" className="mt-3">
              <Link href="/latihan">Latih soal sekarang</Link>
            </Button>
          </section>

          <section className="rounded-lg border border-[#E5EAF0] bg-white p-5">
            <h2 className="text-sm font-semibold text-[#17212B]">Ringkasan Latihan</h2>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-[#64748B]">Soal dinilai otomatis</dt>
                <dd className="font-medium text-[#17212B]">{practiceGraded}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-[#64748B]">Jawaban benar</dt>
                <dd className="font-medium text-[#34765B]">{practiceCorrect}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-[#64748B]">Jawaban salah</dt>
                <dd className="font-medium text-[#B64A4A]">{practiceWrong}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-[#64748B]">Bab disimpan (bookmark)</dt>
                <dd className="font-medium text-[#17212B]">{bookmarkedChapters.length}</dd>
              </div>
            </dl>
          </section>
        </div>
      </div>

      {/* Exam history */}
      <section className="rounded-lg border border-[#E5EAF0] bg-white p-5">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-[#17212B]">
          <History className="h-4 w-4 text-[#315E8A]" aria-hidden="true" /> Riwayat Simulasi UAS
        </h2>
        {examHistory.length === 0 ? (
          <div className="mt-3 rounded-md border border-dashed border-[#E5EAF0] bg-[#F8FAFC] p-6 text-center">
            <p className="text-sm text-[#64748B]">
              Belum ada simulasi yang diselesaikan. Uji kesiapan Anda dengan paket 40 soal.
            </p>
            <Button asChild size="sm" className="mt-3">
              <Link href="/simulasi-uas">Buka Simulasi UAS</Link>
            </Button>
          </div>
        ) : (
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#E5EAF0] text-left text-xs uppercase tracking-wide text-[#64748B]">
                  <th className="px-2 py-2 font-medium">Tanggal</th>
                  <th className="px-2 py-2 font-medium">Skor objektif</th>
                  <th className="px-2 py-2 font-medium">Benar</th>
                  <th className="px-2 py-2 font-medium">Durasi</th>
                  <th className="px-2 py-2 font-medium">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {examHistory.map((result) => (
                  <tr key={result.id} className="border-b border-[#EEF2F6] last:border-0">
                    <td className="px-2 py-2.5 text-[#17212B]">
                      {new Date(result.submittedAt).toLocaleString("id-ID", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </td>
                    <td className="px-2 py-2.5">
                      <Badge
                        variant={
                          result.percentageAuto >= 75
                            ? "success"
                            : result.percentageAuto >= 50
                              ? "warning"
                              : "error"
                        }
                      >
                        {result.percentageAuto}%
                      </Badge>
                    </td>
                    <td className="px-2 py-2.5 text-[#64748B]">
                      {result.autoCorrectCount}/{result.autoGradedCount}
                    </td>
                    <td className="px-2 py-2.5 text-[#64748B]">
                      {Math.round(result.durationUsedSeconds / 60)} menit
                    </td>
                    <td className="px-2 py-2.5">
                      <Button asChild size="sm" variant="ghost">
                        <Link href={`/hasil/${result.id}`}>
                          <FileText className="h-3.5 w-3.5" aria-hidden="true" /> Lihat hasil
                        </Link>
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <ExportImportControls />
    </div>
  );
}