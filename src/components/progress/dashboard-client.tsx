"use client";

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
  Timer,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ALL_CHAPTERS, getChapterBySlug } from "@/content/chapters";
import { getQuestionById } from "@/content/assessments/question-bank";
import { useLearningStore } from "@/stores/useLearningStore";

export function DashboardClient() {
  const hasHydrated = useLearningStore((s) => s.hasHydrated);
  const completedChapters = useLearningStore((s) => s.completedChapters);
  const completedCheckpoints = useLearningStore((s) => s.completedCheckpoints);
  const lastVisitedChapter = useLearningStore((s) => s.lastVisitedChapter);
  const practiceAttempts = useLearningStore((s) => s.practiceAttempts);
  const examHistory = useLearningStore((s) => s.examHistory);
  const activeExamSession = useLearningStore((s) => s.activeExamSession);

  if (!hasHydrated) {
    return <div className="py-12 text-center text-sm text-[#64748B]">Memuat dashboard…</div>;
  }

  const lastChapter = lastVisitedChapter ? getChapterBySlug(lastVisitedChapter) : undefined;
  const nextChapter =
    ALL_CHAPTERS.find((c) => !completedChapters.includes(c.id)) ?? ALL_CHAPTERS[0];
  const continueChapter = lastChapter ?? nextChapter;

  const totalCheckpoints = ALL_CHAPTERS.reduce(
    (sum, chapter) => sum + chapter.checkpoints.length,
    0
  );
  const passedCheckpoints = Object.values(completedCheckpoints).filter(Boolean).length;
  const overallProgress = Math.round((completedChapters.length / ALL_CHAPTERS.length) * 100);

  const recentAttempts = Object.values(practiceAttempts)
    .sort((a, b) => b.attemptedAt - a.attemptedAt)
    .slice(0, 5);

  const lastExam = examHistory[0];

  return (
    <div className="space-y-8">
      {/* Continue learning */}
      <section className="rounded-xl border border-[#D7E2EE] bg-[#F1F6FA] p-6 sm:p-7">
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#315E8A]">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" /> Lanjutkan Belajar
            </p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-[#17212B] sm:text-2xl">
              Modul {continueChapter.number} — {continueChapter.title}
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#475569]">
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
          <div className="rounded-lg border border-[#E5EAF0] bg-white p-4">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-[#17212B]">Progres keseluruhan</span>
              <span className="font-semibold text-[#315E8A]">{overallProgress}%</span>
            </div>
            <Progress value={overallProgress} className="mt-2" />
            <dl className="mt-3 space-y-1.5 text-xs text-[#64748B]">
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
                <dd>{Object.keys(practiceAttempts).length}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        {/* Module progress */}
        <section className="rounded-lg border border-[#E5EAF0] bg-white p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#17212B]">Progres Modul</h2>
            <Button asChild variant="ghost" size="sm">
              <Link href="/materi">
                Semua materi <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <ol className="mt-4 space-y-2.5">
            {ALL_CHAPTERS.map((chapter) => {
              const isCompleted = completedChapters.includes(chapter.id);
              const checkpointsPassed = chapter.checkpoints.filter(
                (c) => completedCheckpoints[c.id]
              ).length;
              const pct = Math.round(
                (checkpointsPassed / chapter.checkpoints.length) * 100
              );
              return (
                <li key={chapter.id}>
                  <Link
                    href={`/materi/${chapter.slug}`}
                    className="block rounded-md border border-[#E5EAF0] px-3 py-2.5 transition-colors hover:border-[#315E8A]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-2 text-sm text-[#17212B]">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#F1F6FA] text-[10px] font-semibold text-[#315E8A]">
                          {chapter.number}
                        </span>
                        {chapter.title}
                      </span>
                      {isCompleted ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#34765B]" aria-label="Selesai" />
                      ) : (
                        <span className="text-xs text-[#94A3B8]">{pct}%</span>
                      )}
                    </div>
                    <Progress value={isCompleted ? 100 : pct} className="mt-1.5 h-1" />
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>

        <div className="space-y-6">
          {/* UAS shortcut */}
          <section className="rounded-lg border border-[#E5EAF0] bg-white p-5">
            <h2 className="flex items-center gap-1.5 text-sm font-semibold text-[#17212B]">
              <Timer className="h-4 w-4 text-[#315E8A]" aria-hidden="true" /> Persiapan UAS
            </h2>
            {activeExamSession ? (
              <>
                <p className="mt-1.5 text-sm text-[#64748B]">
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
                <p className="mt-1.5 text-sm text-[#64748B]">
                  Simulasi terakhir:{" "}
                  <span className="font-medium text-[#17212B]">{lastExam.percentageAuto}%</span>{" "}
                  skor objektif ({lastExam.autoCorrectCount}/{lastExam.autoGradedCount} benar).
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button asChild size="sm">
                    <Link href="/simulasi-uas/mulai">
                      <Play className="h-3.5 w-3.5" aria-hidden="true" /> Ulangi Simulasi
                    </Link>
                  </Button>
                  <Button asChild size="sm" variant="secondary">
                    <Link href={`/hasil/${lastExam.id}`}>Lihat hasil</Link>
                  </Button>
                </div>
              </>
            ) : (
              <>
                <p className="mt-1.5 text-sm text-[#64748B]">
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
          <section className="rounded-lg border border-[#E5EAF0] bg-white p-5">
            <h2 className="flex items-center gap-1.5 text-sm font-semibold text-[#17212B]">
              <History className="h-4 w-4 text-[#4F827D]" aria-hidden="true" /> Aktivitas Terbaru
            </h2>
            {recentAttempts.length === 0 ? (
              <p className="mt-2 text-sm text-[#64748B]">
                Belum ada latihan. Mulai dari{" "}
                <Link href="/latihan" className="text-[#315E8A] underline">
                  Pusat Latihan
                </Link>
                .
              </p>
            ) : (
              <ul className="mt-3 space-y-2">
                {recentAttempts.map((attempt) => {
                  const question = getQuestionById(attempt.questionId);
                  const chapter = ALL_CHAPTERS.find((c) => c.id === attempt.chapterId);
                  return (
                    <li
                      key={attempt.questionId}
                      className="flex items-center justify-between gap-2 border-b border-[#EEF2F6] pb-2 text-xs last:border-0 last:pb-0"
                    >
                      <span className="min-w-0 truncate text-[#475569]">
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

      <section className="rounded-lg border border-[#E5EAF0] bg-white p-5">
        <h2 className="flex items-center gap-1.5 text-sm font-semibold text-[#17212B]">
          <Clock className="h-4 w-4 text-[#94A3B8]" aria-hidden="true" /> Rekomendasi Berikutnya
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
          Selesaikan bab{" "}
          <Link
            href={`/materi/${nextChapter.slug}`}
            className="font-medium text-[#315E8A] underline"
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