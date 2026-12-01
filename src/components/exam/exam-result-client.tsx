"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  Clock,
  FileText,
  RotateCcw,
  Target,
  Trophy,
} from "lucide-react";
import type { ExamAnswerRecord, QuestionItem } from "@/types/curriculum";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Alert } from "@/components/ui/alert";
import { Select } from "@/components/ui/select";
import { CodeBlock } from "@/components/code/code-block";
import { QuestionBadges } from "@/components/questions/question-badges";
import { QuestionSolution } from "@/components/questions/question-solution";
import { getQuestionsByIds } from "@/content/assessments/question-bank";
import { evaluateObjectiveQuestion, isObjectiveQuestion } from "@/lib/scoring/exam-scoring";
import { useLearningStore } from "@/stores/useLearningStore";
import { formatDurationMinutes } from "@/lib/utils";

function describeUserAnswer(
  question: QuestionItem,
  answer: ExamAnswerRecord | undefined
) {
  if (!answer) return "Tidak dijawab";
  if (typeof answer.selectedOptionIndex === "number" && question.options) {
    return question.options[answer.selectedOptionIndex] ?? "Tidak dijawab";
  }
  if (answer.blankAnswers && Object.keys(answer.blankAnswers).length > 0) {
    return Object.entries(answer.blankAnswers)
      .map(([key, value]) => `${key}: ${value || "—"}`)
      .join(" · ");
  }
  if ((answer.textAnswer ?? "").trim()) return answer.textAnswer!;
  return "Tidak dijawab";
}

type ReviewFilter = "all" | "correct" | "incorrect" | "unanswered";

export function ExamResultClient() {
  const searchParams = useSearchParams();
  const resultId = searchParams.get("id") ?? "";
  const hasHydrated = useLearningStore((s) => s.hasHydrated);
  const examHistory = useLearningStore((s) => s.examHistory);
  const updateExamSelfRubric = useLearningStore((s) => s.updateExamSelfRubric);
  const [showReview, setShowReview] = useState(true);
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>("all");

  const result = examHistory.find((r) => r.id === resultId);
  const questions = useMemo(
    () => (result ? getQuestionsByIds(result.questionIds) : []),
    [result]
  );

  const reviewQuestions = useMemo(() => {
    if (!result) return [];
    return questions
      .map((question, index) => ({ question, index }))
      .filter(({ question }) => {
        if (reviewFilter === "all") return true;
        const answer = result.answers[question.id];
        const answered = describeUserAnswer(question, answer) !== "Tidak dijawab";
        if (reviewFilter === "unanswered") return !answered;
        if (!answered || !isObjectiveQuestion(question)) return false;
        const correct = evaluateObjectiveQuestion(question, answer);
        return reviewFilter === "correct" ? correct : !correct;
      });
  }, [questions, result, reviewFilter]);

  const manualScores = useMemo(() => {
    if (!result) return 0;
    return Object.values(result.answers).reduce(
      (sum, answer) => sum + (answer.selfRubricScore ?? 0),
      0
    );
  }, [result]);

  if (!hasHydrated) {
    return (
      <div className="mx-auto max-w-[1280px] px-4 py-16 text-center sm:px-6">
        <p className="text-sm text-[#64748B]">Memuat hasil simulasi…</p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-xl text-center">
          <h1 className="text-2xl font-semibold text-[#17212B]">Hasil tidak ditemukan</h1>
          <p className="mt-2 text-sm text-[#64748B]">
            Hasil simulasi dengan ID <span className="font-mono">{resultId}</span> tidak tersedia
            di penyimpanan browser ini. Mungkin Anda menghapus data progres atau membuka tautan dari
            perangkat lain.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <Button asChild>
              <Link href="/simulasi-uas">Kembali ke Simulasi UAS</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/progres">Buka Progres</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const manualTotal = result.maxTotalPoints - result.maxAutoPoints;
  const finalEarned = result.earnedAutoPoints + manualScores;
  const finalPercentage = Math.round((finalEarned / result.maxTotalPoints) * 100);
  const autoPercentage = result.percentageAuto;

  const correctIds = new Set(
    questions
      .filter(
        (q) =>
          isObjectiveQuestion(q) &&
          evaluateObjectiveQuestion(q, result.answers[q.id])
      )
      .map((q) => q.id)
  );

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#315E8A]">
            Hasil Simulasi
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[#17212B] sm:text-3xl">
            {result.title}
          </h1>
          <p className="mt-1 text-sm text-[#64748B]">
            Dikumpulkan pada{" "}
            {new Date(result.submittedAt).toLocaleString("id-ID", {
              dateStyle: "long",
              timeStyle: "short",
            })}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild variant="secondary">
            <Link href="/simulasi-uas">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Pusat Simulasi
            </Link>
          </Button>
          <Button asChild>
            <Link href="/simulasi-uas/mulai">
              <RotateCcw className="h-4 w-4" aria-hidden="true" /> Ulangi Simulasi
            </Link>
          </Button>
        </div>
      </div>

      {/* Score overview */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-[#D7E2EE] bg-[#F1F6FA] p-5">
          <p className="flex items-center gap-1.5 text-xs font-medium text-[#315E8A]">
            <Trophy className="h-3.5 w-3.5" aria-hidden="true" /> Skor akhir (rubrik mandiri)
          </p>
          <p className="mt-2 text-3xl font-semibold text-[#17212B]">{finalPercentage}%</p>
          <p className="mt-1 text-xs text-[#64748B]">
            {finalEarned} / {result.maxTotalPoints} poin
          </p>
        </div>
        <div className="rounded-lg border border-[#E5EAF0] bg-white p-5">
          <p className="flex items-center gap-1.5 text-xs font-medium text-[#64748B]">
            <CheckCircle2 className="h-3.5 w-3.5 text-[#34765B]" aria-hidden="true" /> Objektif
            otomatis
          </p>
          <p className="mt-2 text-3xl font-semibold text-[#17212B]">{autoPercentage}%</p>
          <p className="mt-1 text-xs text-[#64748B]">
            {result.autoCorrectCount} / {result.autoGradedCount} soal benar ·{" "}
            {result.earnedAutoPoints}/{result.maxAutoPoints} poin
          </p>
        </div>
        <div className="rounded-lg border border-[#E5EAF0] bg-white p-5">
          <p className="flex items-center gap-1.5 text-xs font-medium text-[#64748B]">
            <FileText className="h-3.5 w-3.5 text-[#4F827D]" aria-hidden="true" /> Evaluasi rubrik
          </p>
          <p className="mt-2 text-3xl font-semibold text-[#17212B]">
            {manualScores}
            <span className="text-base font-normal text-[#64748B]">/{manualTotal}</span>
          </p>
          <p className="mt-1 text-xs text-[#64748B]">
            {result.manualReviewCount} soal uraian & implementasi
          </p>
        </div>
        <div className="rounded-lg border border-[#E5EAF0] bg-white p-5">
          <p className="flex items-center gap-1.5 text-xs font-medium text-[#64748B]">
            <Clock className="h-3.5 w-3.5 text-[#A66A2C]" aria-hidden="true" /> Waktu pengerjaan
          </p>
          <p className="mt-2 text-3xl font-semibold text-[#17212B]">
            {formatDurationMinutes(result.durationUsedSeconds)}
          </p>
          <p className="mt-1 text-xs text-[#64748B]">dari 120 menit</p>
        </div>
      </div>

      <Alert variant="info" className="mt-4">
        Skor objektif dihitung otomatis oleh sistem. Skor uraian dan implementasi diisi melalui
        evaluasi rubrik mandiri — bukan hasil penilaian AI atau kompilasi otomatis.
      </Alert>

      {/* Chapter breakdown */}
      <section className="mt-8">
        <h2 className="text-lg font-semibold text-[#17212B]">Analisis Penguasaan per Bab</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {result.chapterBreakdown.map((chapter) => {
            const pct =
              chapter.maxPoints > 0
                ? Math.round((chapter.earnedPoints / chapter.maxPoints) * 100)
                : 0;
            return (
              <div
                key={chapter.chapterId}
                className="rounded-lg border border-[#E5EAF0] bg-white p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-medium text-[#17212B]">
                    Modul {chapter.chapterNumber}
                  </p>
                  <Badge variant={pct >= 75 ? "success" : pct >= 50 ? "warning" : "error"}>
                    {pct}%
                  </Badge>
                </div>
                <Progress value={pct} className="mt-2" />
                <p className="mt-1.5 text-xs text-[#64748B]">
                  {chapter.autoCorrect}/{chapter.autoGradedQuestions} soal objektif benar ·{" "}
                  {chapter.earnedPoints}/{chapter.maxPoints} poin otomatis
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Review */}
      <section className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-lg font-semibold text-[#17212B]">Pembahasan Jawaban</h2>
          <div className="flex flex-wrap items-end gap-2">
            {showReview ? (
              <Select
                label="Tampilkan"
                hideLabel
                value={reviewFilter}
                onChange={(value) => setReviewFilter(value as ReviewFilter)}
                options={[
                  { value: "all", label: "Semua soal" },
                  { value: "correct", label: "Benar" },
                  { value: "incorrect", label: "Salah" },
                  { value: "unanswered", label: "Tidak dijawab" },
                ]}
                className="w-[170px]"
              />
            ) : null}
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => setShowReview((v) => !v)}
            >
              {showReview ? "Sembunyikan pembahasan" : "Tampilkan pembahasan"}
            </Button>
          </div>
        </div>

        {showReview ? (
          <div className="mt-4 space-y-4">
            {reviewQuestions.length === 0 ? (
              <p className="rounded-lg border border-dashed border-[#E5EAF0] bg-[#F8FAFC] p-8 text-center text-sm text-[#64748B]">
                Tidak ada soal pada filter ini.
              </p>
            ) : null}
            {reviewQuestions.map(({ question, index }) => {
              const answer = result.answers[question.id];
              const objective = isObjectiveQuestion(question);
              const correct = objective ? correctIds.has(question.id) : undefined;
              const userAnswer = describeUserAnswer(question, answer);

              return (
                <article
                  key={question.id}
                  className="rounded-lg border border-[#E5EAF0] bg-white p-4 sm:p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {objective ? (
                        correct ? (
                          <CheckCircle2
                            className="h-5 w-5 text-[#34765B]"
                            aria-label="Benar"
                          />
                        ) : (
                          <Circle className="h-5 w-5 text-[#B64A4A]" aria-label="Salah" />
                        )
                      ) : (
                        <Circle className="h-5 w-5 text-[#94A3B8]" aria-label="Perlu evaluasi" />
                      )}
                      <h3 className="text-sm font-semibold text-[#17212B]">
                        Soal {index + 1}
                        <span className="ml-2 text-xs font-normal text-[#94A3B8]">
                          {question.id}
                        </span>
                      </h3>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs text-[#94A3B8]">{question.points} poin</span>
                      {answer?.flagged ? <Badge variant="warning">Ditandai</Badge> : null}
                    </div>
                  </div>

                  <div className="mt-2">
                    <QuestionBadges question={question} />
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#17212B]">{question.question}</p>
                  {question.code ? (
                    <div className="mt-3">
                      <CodeBlock code={question.code} title="Kode soal" maxHeight={300} />
                    </div>
                  ) : null}

                  <div className="mt-3 rounded-md border border-[#E5EAF0] bg-[#F8FAFC] px-3 py-2">
                    <p className="text-xs font-medium text-[#64748B]">Jawaban Anda</p>
                    <p className="mt-1 whitespace-pre-wrap font-mono text-xs text-[#17212B]">
                      {userAnswer}
                    </p>
                  </div>

                  {!objective ? (
                    <div className="mt-3 flex flex-wrap items-center gap-3 rounded-md border border-[#ECD9C4] bg-[#FDF7F0] px-3 py-2.5">
                      <label
                        htmlFor={`self-score-${question.id}`}
                        className="text-xs font-medium text-[#7A4E1E]"
                      >
                        Nilai mandiri berbasis rubrik (0–{question.points})
                      </label>
                      <select
                        id={`self-score-${question.id}`}
                        value={answer?.selfRubricScore ?? 0}
                        onChange={(event) =>
                          updateExamSelfRubric(
                            result.id,
                            question.id,
                            Number(event.target.value)
                          )
                        }
                        className="rounded-md border border-[#E5EAF0] bg-white px-2 py-1 text-xs text-[#17212B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315E8A]"
                      >
                        {Array.from({ length: question.points + 1 }, (_, i) => (
                          <option key={i} value={i}>
                            {i}
                          </option>
                        ))}
                      </select>
                      <span className="text-xs text-[#7A4E1E]">
                        Tersimpan: {answer?.selfRubricScore ?? 0} poin
                      </span>
                    </div>
                  ) : null}

                  <div className="mt-3">
                    <QuestionSolution question={question} isCorrect={correct} />
                  </div>
                </article>
              );
            })}
          </div>
        ) : null}

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Button asChild variant="secondary">
            <Link href="/progres">
              <Target className="h-4 w-4" aria-hidden="true" /> Lihat Progres Belajar
            </Link>
          </Button>
          <Button asChild>
            <Link href="/simulasi-uas/mulai">
              <RotateCcw className="h-4 w-4" aria-hidden="true" /> Ulangi Simulasi
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}