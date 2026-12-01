"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpDown,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Compass,
  Database,
  FileText,
  History,
  ShieldCheck,
  Target,
  Trophy,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Select } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ALL_CHAPTERS, getChapterBySlug } from "@/content/chapters";
import { useLearningStore } from "@/stores/useLearningStore";
import { ExportImportControls } from "@/components/progress/export-import-controls";

const TOTAL_CHECKPOINTS = ALL_CHAPTERS.reduce(
  (sum, chapter) => sum + chapter.checkpoints.length,
  0
);

type HistorySort = "latest" | "highest" | "lowest";

export function ProgressDashboardClient() {
  const hasHydrated = useLearningStore((s) => s.hasHydrated);
  const completedChapters = useLearningStore((s) => s.completedChapters);
  const completedCheckpoints = useLearningStore((s) => s.completedCheckpoints);
  const lastVisitedChapter = useLearningStore((s) => s.lastVisitedChapter);
  const practiceAttempts = useLearningStore((s) => s.practiceAttempts);
  const bookmarkedChapters = useLearningStore((s) => s.bookmarkedChapters);
  const bookmarkedQuestions = useLearningStore((s) => s.bookmarkedQuestions);
  const examHistory = useLearningStore((s) => s.examHistory);

  const [historySort, setHistorySort] = useState<HistorySort>("latest");

  const passedCheckpointCount = Object.values(completedCheckpoints).filter(Boolean).length;
  const practiceList = Object.values(practiceAttempts);
  const practiceCorrect = practiceList.filter((attempt) => attempt.isCorrect === true).length;
  const practiceWrong = practiceList.filter((attempt) => attempt.isCorrect === false).length;
  const practiceGraded = practiceCorrect + practiceWrong;
  const practiceAccuracy =
    practiceGraded > 0 ? Math.round((practiceCorrect / practiceGraded) * 100) : 0;

  const chapterStats = ALL_CHAPTERS.map((chapter) => {
    const chapterAttempts = practiceList.filter((attempt) => attempt.chapterId === chapter.id);
    const correct = chapterAttempts.filter((attempt) => attempt.isCorrect === true).length;
    const graded = chapterAttempts.filter((attempt) => attempt.isCorrect !== null).length;
    const checkpointsPassed = chapter.checkpoints.filter(
      (checkpoint) => completedCheckpoints[checkpoint.id]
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

  const sortedHistory = useMemo(() => {
    const copy = [...examHistory];
    if (historySort === "highest") return copy.sort((a, b) => b.percentageAuto - a.percentageAuto);
    if (historySort === "lowest") return copy.sort((a, b) => a.percentageAuto - b.percentageAuto);
    return copy.sort((a, b) => b.submittedAt - a.submittedAt);
  }, [examHistory, historySort]);

  const lastChapter = lastVisitedChapter ? getChapterBySlug(lastVisitedChapter) : undefined;
  const nextChapter =
    ALL_CHAPTERS.find((chapter) => !completedChapters.includes(chapter.id)) ?? ALL_CHAPTERS[0];
  const continueChapter = lastChapter ?? nextChapter;

  if (!hasHydrated) {
    return (
      <div className="py-12 text-center text-sm text-[#6D6656]">Memuat progres belajar...</div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Continue learning */}
      <section className="relative overflow-hidden rounded-2xl border border-[#D8D0BE] bg-[#E9EFE8] p-6 sm:p-7">
        <div className="pointer-events-none absolute inset-0 hero-glow" aria-hidden="true" />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#2E5A6B]">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" /> Lanjutkan Belajar
            </p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-[#24343C]">
              Modul {continueChapter.number} — {continueChapter.title}
            </h2>
            <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-[#4A5560]">
              {lastChapter
                ? "Lanjutkan membaca bab terakhir atau uji pemahaman lewat latihannya."
                : "Bab yang cocok untuk Anda mulai berikutnya."}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild>
              <Link href={`/materi/${continueChapter.slug}`}>
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                {lastChapter ? "Lanjutkan Membaca" : "Mulai Bab Ini"}
              </Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href={`/latihan/${continueChapter.slug}`}>
                <ClipboardList className="h-4 w-4" aria-hidden="true" /> Latihan Bab
              </Link>
            </Button>
          </div>
        </div>
      </section>
      {/* Overview stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            icon: BookOpen,
            label: "Bab selesai",
            value: `${completedChapters.length}/${ALL_CHAPTERS.length}`,
            hint: "Tandai bab selesai dari halaman materi",
            tone: "bg-[#E9EFE8] text-[#2E5A6B]",
          },
          {
            icon: CheckCircle2,
            label: "Checkpoint lulus",
            value: `${passedCheckpointCount}/${TOTAL_CHECKPOINTS}`,
            hint: "Checkpoint interaktif di tiap bab",
            tone: "bg-[#EFF8F4] text-[#3F7A5E]",
          },
          {
            icon: ClipboardList,
            label: "Latihan dikerjakan",
            value: String(practiceList.length),
            hint: `Akurasi ${practiceAccuracy}% dari ${practiceGraded} soal dinilai`,
            tone: "bg-[#EAF0E9] text-[#4A6E5E]",
          },
          {
            icon: Trophy,
            label: "Simulasi UAS",
            value: String(examHistory.length),
            hint: bestExam === null ? "Belum ada simulasi" : `Skor objektif terbaik ${bestExam}%`,
            tone: "bg-[#FDF7F0] text-[#A66A2C]",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="card-lift rounded-xl border border-[#E6DDCA] bg-[#FFFCF4] p-4 hover:border-[#CBBFA8]"
          >
            <span className={`flex h-9 w-9 items-center justify-center rounded-md ${stat.tone}`}>
              <stat.icon className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
            <p className="mt-3 text-2xl font-semibold text-[#24343C]">{stat.value}</p>
            <p className="text-sm font-medium text-[#24343C]">{stat.label}</p>
            <p className="mt-0.5 text-xs text-[#9A9280]">{stat.hint}</p>
          </div>
        ))}
      </div>

      <Tabs defaultValue="ringkasan">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <TabsList className="h-auto flex-wrap">
            <TabsTrigger value="ringkasan" className="gap-1.5">
              <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" /> Ringkasan
            </TabsTrigger>
            <TabsTrigger value="riwayat" className="gap-1.5">
              <History className="h-3.5 w-3.5" aria-hidden="true" /> Riwayat UAS
            </TabsTrigger>
            <TabsTrigger value="data" className="gap-1.5">
              <Database className="h-3.5 w-3.5" aria-hidden="true" /> Data Lokal
            </TabsTrigger>
          </TabsList>
          <p className="flex items-center gap-1.5 text-[11px] text-[#9A9280]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#3F7A5E]" aria-hidden="true" />
            Tersimpan lokal · pembaruan otomatis
          </p>
        </div>

        <TabsContent value="ringkasan">
          <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
            {/* Chapter completion */}
            <section className="rounded-xl border border-[#E6DDCA] bg-[#FFFCF4] p-5">
              <div className="flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-sm font-semibold text-[#24343C]">
                  <BarChart3 className="h-4 w-4 text-[#2E5A6B]" aria-hidden="true" /> Penyelesaian
                  Bab & Checkpoint
                </h2>
                <Button asChild variant="ghost" size="sm">
                  <Link href="/materi">
                    Semua materi <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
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
                          className="text-sm text-[#24343C] hover:text-[#2E5A6B]"
                        >
                          Modul {stat.chapter.number} — {stat.chapter.title}
                        </Link>
                        <div className="flex items-center gap-2">
                          {stat.isCompleted ? <Badge variant="success">Selesai</Badge> : null}
                          <span className="text-xs text-[#6D6656]">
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

            {/* Weak areas + summary */}
            <div className="space-y-6">
              <section className="rounded-xl border border-[#E6DDCA] bg-[#FFFCF4] p-5">
                <h2 className="flex items-center gap-2 text-sm font-semibold text-[#24343C]">
                  <Target className="h-4 w-4 text-[#A66A2C]" aria-hidden="true" /> Area yang Perlu
                  Diperkuat
                </h2>
                {weakAreas.length === 0 ? (
                  <p className="mt-3 text-sm leading-relaxed text-[#6D6656]">
                    Belum ada data latihan yang cukup untuk menganalisis kelemahan. Kerjakan
                    beberapa soal per bab di Pusat Latihan.
                  </p>
                ) : (
                  <ul className="mt-3 space-y-2.5">
                    {weakAreas.slice(0, 3).map((stat) => (
                      <li key={stat.chapter.id}>
                        <Link
                          href={`/latihan/${stat.chapter.slug}`}
                          className="flex items-center justify-between gap-2 rounded-md border border-[#ECD9C4] bg-[#FDF7F0] px-3 py-2 text-sm text-[#7A4E1E] transition-colors hover:border-[#A66A2C]"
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

              <section className="rounded-xl border border-[#E6DDCA] bg-[#FFFCF4] p-5">
                <h2 className="text-sm font-semibold text-[#24343C]">Ringkasan Latihan</h2>
                <dl className="mt-3 space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <dt className="text-[#6D6656]">Soal dinilai otomatis</dt>
                    <dd className="font-medium text-[#24343C]">{practiceGraded}</dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-[#6D6656]">Jawaban benar</dt>
                    <dd className="font-medium text-[#3F7A5E]">{practiceCorrect}</dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-[#6D6656]">Jawaban salah</dt>
                    <dd className="font-medium text-[#B64A4A]">{practiceWrong}</dd>
                  </div>
                  <div className="flex items-center justify-between border-t border-[#EFE7D6] pt-2">
                    <dt className="text-[#6D6656]">Bab disimpan</dt>
                    <dd className="font-medium text-[#24343C]">{bookmarkedChapters.length}</dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-[#6D6656]">Soal disimpan</dt>
                    <dd className="font-medium text-[#24343C]">{bookmarkedQuestions.length}</dd>
                  </div>
                </dl>
              </section>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="riwayat">
          <section className="rounded-xl border border-[#E6DDCA] bg-[#FFFCF4] p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="flex items-center gap-2 text-sm font-semibold text-[#24343C]">
                  <History className="h-4 w-4 text-[#2E5A6B]" aria-hidden="true" /> Riwayat
                  Simulasi UAS
                </h2>
                <p className="mt-1 text-xs text-[#6D6656]">
                  {examHistory.length} sesi tersimpan
                  {bestExam !== null ? ` · skor objektif terbaik ${bestExam}%` : ""}
                </p>
              </div>
              <Select
                label="Urutkan"
                hideLabel
                value={historySort}
                onChange={(value) => setHistorySort(value as HistorySort)}
                icon={ArrowUpDown}
                options={[
                  { value: "latest", label: "Terbaru" },
                  { value: "highest", label: "Skor tertinggi" },
                  { value: "lowest", label: "Skor terendah" },
                ]}
                className="sm:w-[190px]"
              />
            </div>

            {examHistory.length === 0 ? (
              <div className="mt-4 rounded-lg border border-dashed border-[#E6DDCA] bg-[#F4EEDF] p-8 text-center">
                <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#E9EFE8] text-[#2E5A6B]">
                  <Trophy className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-3 text-sm text-[#6D6656]">
                  Belum ada simulasi yang diselesaikan. Uji kesiapan Anda dengan paket 40 soal.
                </p>
                <Button asChild size="sm" className="mt-3">
                  <Link href="/simulasi-uas">Buka Simulasi UAS</Link>
                </Button>
              </div>
            ) : (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#E6DDCA] text-left text-xs uppercase tracking-wide text-[#6D6656]">
                      <th className="px-2 py-2 font-medium">Tanggal</th>
                      <th className="px-2 py-2 font-medium">Skor objektif</th>
                      <th className="px-2 py-2 font-medium">Benar</th>
                      <th className="px-2 py-2 font-medium">Durasi</th>
                      <th className="px-2 py-2 font-medium">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sortedHistory.map((result) => (
                      <tr key={result.id} className="border-b border-[#EFE7D6] last:border-0">
                        <td className="px-2 py-2.5 text-[#24343C]">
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
                        <td className="px-2 py-2.5 text-[#6D6656]">
                          {result.autoCorrectCount}/{result.autoGradedCount}
                        </td>
                        <td className="px-2 py-2.5 text-[#6D6656]">
                          {Math.round(result.durationUsedSeconds / 60)} menit
                        </td>
                        <td className="px-2 py-2.5">
                          <Button asChild size="sm" variant="ghost">
                            <Link href={`/hasil/?id=${encodeURIComponent(result.id)}`}>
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
        </TabsContent>

        <TabsContent value="data">
          <ExportImportControls />
        </TabsContent>
      </Tabs>
    </div>
  );
}