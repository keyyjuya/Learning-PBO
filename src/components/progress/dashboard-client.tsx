"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  ClipboardList,
  Compass,
  History,
  Play,
  Sparkles,
  Timer,
  TrendingUp,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Select } from "@/components/ui/select";
import { ALL_CHAPTERS, getChapterBySlug } from "@/content/chapters";
import { getQuestionById } from "@/content/assessments/question-bank";
import { useLearningStore } from "@/stores/useLearningStore";

type ModuleFilter = "all" | "in-progress" | "completed";

export function DashboardClient() {
  const hasHydrated = useLearningStore((s) => s.hasHydrated);
  const completedChapters = useLearningStore((s) => s.completedChapters);
  const completedCheckpoints = useLearningStore((s) => s.completedCheckpoints);
  const lastVisitedChapter = useLearningStore((s) => s.lastVisitedChapter);
  const practiceAttempts = useLearningStore((s) => s.practiceAttempts);
  const examHistory = useLearningStore((s) => s.examHistory);
  const activeExamSession = useLearningStore((s) => s.activeExamSession);

  const [moduleFilter, setModuleFilter] = useState<ModuleFilter>("all");

  if (!hasHydrated) {
    return <div className="py-12 text-center text-sm text-[#6D6656]">Memuat dashboard...</div>;
  }

  const lastChapter = lastVisitedChapter ? getChapterBySlug(lastVisitedChapter) : undefined;
  const nextChapter =
    ALL_CHAPTERS.find((chapter) => !completedChapters.includes(chapter.id)) ?? ALL_CHAPTERS[0];
  const continueChapter = lastChapter ?? nextChapter;

  const totalCheckpoints = ALL_CHAPTERS.reduce(
    (sum, chapter) => sum + chapter.checkpoints.length,
    0
  );
  const passedCheckpoints = Object.values(completedCheckpoints).filter(Boolean).length;
  const overallProgress = Math.round((completedChapters.length / ALL_CHAPTERS.length) * 100);
  const checkpointProgress = Math.round((passedCheckpoints / totalCheckpoints) * 100);
  const attemptedCount = Object.keys(practiceAttempts).length;

  const practiceList = Object.values(practiceAttempts);
  const graded = practiceList.filter((attempt) => attempt.isCorrect !== null);
  const correct = graded.filter((attempt) => attempt.isCorrect === true).length;
  const accuracy = graded.length > 0 ? Math.round((correct / graded.length) * 100) : 0;

  const activeDays = new Set(
    [
      ...practiceList.map((attempt) => new Date(attempt.attemptedAt).toDateString()),
      ...examHistory.map((result) => new Date(result.submittedAt).toDateString()),
    ]
  ).size;

  const recentAttempts = practiceList.sort((a, b) => b.attemptedAt - a.attemptedAt).slice(0, 5);
  const lastExam = examHistory[0];

  const filteredChapters = ALL_CHAPTERS.filter((chapter) => {
    if (moduleFilter === "all") return true;
    const isCompleted = completedChapters.includes(chapter.id);
    if (moduleFilter === "completed") return isCompleted;
    const hasStarted = chapter.checkpoints.some((checkpoint) => completedCheckpoints[checkpoint.id]);
    return !isCompleted && hasStarted;
  });

  return (
    <div className="space-y-6">
      {/* Continue learning */}
      <section className="relative overflow-hidden rounded-2xl border border-[#D8D0BE] bg-[#E9EFE8] p-6 sm:p-7">
        <div className="pointer-events-none absolute inset-0 hero-glow" aria-hidden="true" />
        <div className="relative grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#2E5A6B]">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" /> Lanjutkan Belajar
            </p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-[#24343C] sm:text-2xl">
              Modul {continueChapter.number} — {continueChapter.title}
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#4A5560]">
              {lastChapter
                ? "Terakhir Anda membuka bab ini. Lanjutkan membaca atau uji pemahaman dengan checkpoint interaktif."
                : "Ini bab yang direkomendasikan untuk Anda mulai. Ikuti urutan modul agar fondasi PBO terbangun runtut."}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button asChild>
                <Link href={`/materi/${continueChapter.slug}`}>
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  {lastChapter ? "Lanjutkan Membaca" : "Mulai Bab Ini"}
                </Link>
              </Button>
              <Button asChild variant="secondary">
                <Link href={`/latihan/${continueChapter.slug}`}>
                  <ClipboardList className="h-4 w-4" aria-hidden="true" /> Latihan Bab Ini
                </Link>
              </Button>
            </div>
          </div>
          <div className="rounded-xl border border-[#E6DDCA] bg-[#FFFCF4] p-4">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-[#24343C]">Progres keseluruhan</span>
              <span className="font-semibold text-[#2E5A6B]">{overallProgress}%</span>
            </div>
            <Progress value={overallProgress} className="mt-2" />
            <dl className="mt-3 space-y-1.5 text-xs text-[#6D6656]">
              <div className="flex justify-between">
                <dt>Bab selesai</dt>
                <dd>
                  {completedChapters.length}/{ALL_CHAPTERS.length}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt>Checkpoint lulus</dt>
                <dd>
                  {passedCheckpoints}/{totalCheckpoints}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt>Latihan dikerjakan</dt>
                <dd>{attemptedCount}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Stat tiles */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            icon: BookOpen,
            label: "Bab selesai",
            value: `${completedChapters.length}/${ALL_CHAPTERS.length}`,
            tone: "bg-[#E9EFE8] text-[#2E5A6B]",
          },
          {
            icon: CheckCircle2,
            label: "Checkpoint",
            value: `${checkpointProgress}%`,
            tone: "bg-[#EFF8F4] text-[#3F7A5E]",
          },
          {
            icon: TrendingUp,
            label: "Akurasi latihan",
            value: `${accuracy}%`,
            tone: "bg-[#EAF0E9] text-[#4A6E5E]",
          },
          {
            icon: Sparkles,
            label: "Hari aktif",
            value: String(activeDays),
            tone: "bg-[#FDF7F0] text-[#A66A2C]",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="flex items-center gap-3 rounded-xl border border-[#E6DDCA] bg-[#FFFCF4] p-3.5"
          >
            <span className={`flex h-9 w-9 items-center justify-center rounded-md ${stat.tone}`}>
              <stat.icon className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-lg font-semibold leading-tight text-[#24343C]">{stat.value}</p>
              <p className="text-xs text-[#6D6656]">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        {/* Module progress */}
        <section className="rounded-xl border border-[#E6DDCA] bg-[#FFFCF4] p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-sm font-semibold text-[#24343C]">Progres Modul</h2>
            <div className="flex items-center gap-2">
              <Select
                label="Filter modul"
                hideLabel
                value={moduleFilter}
                onChange={(value) => setModuleFilter(value as ModuleFilter)}
                options={[
                  { value: "all", label: "Semua modul" },
                  { value: "in-progress", label: "Sedang dipelajari" },
                  { value: "completed", label: "Selesai" },
                ]}
                className="w-[160px]"
              />
              <Button asChild variant="ghost" size="sm">
                <Link href="/materi">
                  Semua <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
          {filteredChapters.length === 0 ? (
            <p className="mt-4 rounded-md border border-dashed border-[#E6DDCA] bg-[#F4EEDF] p-4 text-sm text-[#6D6656]">
              Belum ada modul pada filter ini.{" "}
              <Link href="/materi" className="text-[#2E5A6B] underline">
                Mulai dari materi
              </Link>
              .
            </p>
          ) : (
            <ol className="mt-4 space-y-2.5">
              {filteredChapters.map((chapter) => {
                const isCompleted = completedChapters.includes(chapter.id);
                const checkpointsPassed = chapter.checkpoints.filter(
                  (checkpoint) => completedCheckpoints[checkpoint.id]
                ).length;
                const pct = Math.round(
                  (checkpointsPassed / chapter.checkpoints.length) * 100
                );
                return (
                  <li key={chapter.id}>
                    <Link
                      href={`/materi/${chapter.slug}`}
                      className="block rounded-md border border-[#E6DDCA] px-3 py-2.5 transition-colors hover:border-[#2E5A6B]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex items-center gap-2 text-sm text-[#24343C]">
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#E9EFE8] text-[10px] font-semibold text-[#2E5A6B]">
                            {chapter.number}
                          </span>
                          {chapter.title}
                        </span>
                        {isCompleted ? (
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-[#3F7A5E]"
                            aria-label="Selesai"
                          />
                        ) : (
                          <span className="text-xs text-[#9A9280]">{pct}%</span>
                        )}
                      </div>
                      <Progress value={isCompleted ? 100 : pct} className="mt-1.5 h-1" />
                    </Link>
                  </li>
                );
              })}
            </ol>
          )}
        </section>

        <div className="space-y-6">
          {/* UAS shortcut */}
          <section className="rounded-xl border border-[#E6DDCA] bg-[#FFFCF4] p-5">
            <h2 className="flex items-center gap-1.5 text-sm font-semibold text-[#24343C]">
              <Timer className="h-4 w-4 text-[#2E5A6B]" aria-hidden="true" /> Persiapan UAS
            </h2>
            {activeExamSession ? (
              <>
                <p className="mt-1.5 text-sm text-[#6D6656]">
                  Ada sesi simulasi yang belum dikumpulkan. Lanjutkan sebelum waktu habis.
                </p>
                <Button asChild size="sm" className="mt-3">
                  <Link href="/simulasi-uas/mulai">
                    <Play className="h-3.5 w-3.5" aria-hidden="true" /> Lanjutkan Simulasi
                  </Link>
                </Button>
              </>
            ) : lastExam ? (
              <>
                <div className="mt-3 flex items-center justify-between rounded-lg bg-[#F4EEDF] px-3 py-2">
                  <span className="text-xs text-[#6D6656]">Skor objektif terakhir</span>
                  <Badge
                    variant={
                      lastExam.percentageAuto >= 75
                        ? "success"
                        : lastExam.percentageAuto >= 50
                          ? "warning"
                          : "error"
                    }
                  >
                    {lastExam.percentageAuto}%
                  </Badge>
                </div>
                <p className="mt-2 text-xs text-[#6D6656]">
                  {lastExam.autoCorrectCount}/{lastExam.autoGradedCount} soal benar
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button asChild size="sm">
                    <Link href="/simulasi-uas/mulai">
                      <Play className="h-3.5 w-3.5" aria-hidden="true" /> Ulangi Simulasi
                    </Link>
                  </Button>
                  <Button asChild size="sm" variant="secondary">
                    <Link href={`/hasil/?id=${encodeURIComponent(lastExam.id)}`}>Lihat hasil</Link>
                  </Button>
                </div>
              </>
            ) : (
              <>
                <p className="mt-1.5 text-sm text-[#6D6656]">
                  Uji kesiapan dengan 40 soal gabungan Modul 1–8 selama 120 menit.
                </p>
                <Button asChild size="sm" className="mt-3">
                  <Link href="/simulasi-uas">
                    <Play className="h-3.5 w-3.5" aria-hidden="true" /> Buka Simulasi UAS
                  </Link>
                </Button>
              </>
            )}
          </section>

          {/* Recent activity */}
          <section className="rounded-xl border border-[#E6DDCA] bg-[#FFFCF4] p-5">
            <h2 className="flex items-center gap-1.5 text-sm font-semibold text-[#24343C]">
              <History className="h-4 w-4 text-[#5C7F6D]" aria-hidden="true" /> Aktivitas Terbaru
            </h2>
            {recentAttempts.length === 0 ? (
              <p className="mt-2 text-sm text-[#6D6656]">
                Belum ada latihan. Mulai dari{" "}
                <Link href="/latihan" className="text-[#2E5A6B] underline">
                  Pusat Latihan
                </Link>
                .
              </p>
            ) : (
              <ul className="mt-3 space-y-2">
                {recentAttempts.map((attempt) => {
                  const question = getQuestionById(attempt.questionId);
                  const chapter = ALL_CHAPTERS.find((item) => item.id === attempt.chapterId);
                  return (
                    <li
                      key={attempt.questionId}
                      className="flex items-center justify-between gap-2 border-b border-[#EFE7D6] pb-2 text-xs last:border-0 last:pb-0"
                    >
                      <span className="min-w-0 truncate text-[#4A5560]">
                        {question?.id ?? attempt.questionId}
                        {chapter ? ` · Modul ${chapter.number}` : ""}
                      </span>
                      <Badge
                        variant={
                          attempt.isCorrect === true
                            ? "success"
                            : attempt.isCorrect === false
                              ? "error"
                              : "secondary"
                        }
                      >
                        {attempt.isCorrect === true
                          ? "Benar"
                          : attempt.isCorrect === false
                            ? "Salah"
                            : "Dikerjakan"}
                      </Badge>
                    </li>
                  );
                })}
              </ul>
            )}
            <Button asChild variant="ghost" size="sm" className="mt-3">
              <Link href="/progres">
                Lihat progres lengkap <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </Button>
          </section>
        </div>
      </div>

      <section className="rounded-xl border border-[#E6DDCA] bg-[#FFFCF4] p-5">
        <h2 className="flex items-center gap-1.5 text-sm font-semibold text-[#24343C]">
          <Clock className="h-4 w-4 text-[#9A9280]" aria-hidden="true" /> Rekomendasi Berikutnya
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-[#6D6656]">
          Selesaikan bab{" "}
          <Link
            href={`/materi/${nextChapter.slug}`}
            className="font-medium text-[#2E5A6B] underline"
          >
            {nextChapter.title}
          </Link>{" "}
          lalu kerjakan checkpoint interaktifnya. Setelah itu, latih soal bab tersebut dan tinjau
          pembahasan untuk memperkuat pemahaman.
        </p>
      </section>
    </div>
  );
}