"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Clock,
  Flag,
  Save,
  Send,
  Timer,
} from "lucide-react";
import type { ExamAnswerRecord, QuestionItem } from "@/types/curriculum";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Select } from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Alert } from "@/components/ui/alert";
import { CodeBlock } from "@/components/code/code-block";
import { QuestionBadges } from "@/components/questions/question-badges";
import { QuestionAnswerForm } from "@/components/questions/question-answer-form";
import { UAS_SIMULATION_DURATION_SECONDS } from "@/content/assessments/uas-comprehensive";
import { calculateExamResult } from "@/lib/scoring/exam-scoring";
import { useLearningStore } from "@/stores/useLearningStore";
import { cn, formatDurationMinutes } from "@/lib/utils";

function hasContent(answer: ExamAnswerRecord | undefined): boolean {
  if (!answer) return false;
  return (
    typeof answer.selectedOptionIndex === "number" ||
    (answer.textAnswer ?? "").trim().length > 0 ||
    Object.values(answer.blankAnswers ?? {}).some((v) => (v ?? "").trim().length > 0)
  );
}

export function ExamSimulationClient({ questions }: { questions: QuestionItem[] }) {
  const router = useRouter();

  const hasHydrated = useLearningStore((s) => s.hasHydrated);
  const session = useLearningStore((s) => s.activeExamSession);
  const startExamSession = useLearningStore((s) => s.startExamSession);
  const updateExamAnswer = useLearningStore((s) => s.updateExamAnswer);
  const setExamCurrentIndex = useLearningStore((s) => s.setExamCurrentIndex);
  const saveExamResult = useLearningStore((s) => s.saveExamResult);

  const [now, setNow] = useState(() => Date.now());
  const [confirmOpen, setConfirmOpen] = useState(false);
  const startedRef = useRef(false);
  const submittedRef = useRef(false);

  const questionMap = useMemo(() => new Map(questions.map((q) => [q.id, q])), [questions]);
  const sessionQuestions = useMemo(
    () =>
      (session?.questionIds ?? [])
        .map((id) => questionMap.get(id))
        .filter((q): q is QuestionItem => Boolean(q)),
    [session, questionMap]
  );

  // Start a session once the persisted store has hydrated and none exists.
  useEffect(() => {
    if (!hasHydrated || session || startedRef.current) return;
    startedRef.current = true;
    startExamSession({
      id: `exam-${Date.now()}`,
      title: "Simulasi UAS Komprehensif PBO (Modul 1–8)",
      startedAt: Date.now(),
      durationSeconds: UAS_SIMULATION_DURATION_SECONDS,
      questionIds: questions.map((q) => q.id),
      answers: {},
      currentIndex: 0,
    });
  }, [hasHydrated, session, startExamSession, questions]);

  useEffect(() => {
    const interval = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  const remainingSeconds = session
    ? Math.max(
        0,
        Math.floor((session.startedAt + session.durationSeconds * 1000 - now) / 1000)
      )
    : UAS_SIMULATION_DURATION_SECONDS;

  const submitExam = useCallback(() => {
    if (!session || submittedRef.current) return;
    submittedRef.current = true;
    const answeredQuestions = sessionQuestions.length > 0 ? sessionQuestions : questions;
    const result = calculateExamResult({
      id: `hasil-${Date.now()}`,
      title: session.title,
      questions: answeredQuestions,
      answers: session.answers,
      durationUsedSeconds: Math.min(
        session.durationSeconds,
        Math.floor((Date.now() - session.startedAt) / 1000)
      ),
    });
    saveExamResult(result);
    router.push(`/hasil/?id=${encodeURIComponent(result.id)}`);
  }, [session, sessionQuestions, questions, saveExamResult, router]);

  useEffect(() => {
    if (!hasHydrated || !session || submittedRef.current) return;
    if (remainingSeconds <= 0) {
      submitExam();
    }
  }, [hasHydrated, session, remainingSeconds, submitExam]);

  if (!hasHydrated) {
    return (
      <div className="mx-auto max-w-[1280px] px-4 py-16 text-center sm:px-6">
        <p className="text-sm text-[#6D6656]">Memuat sesi simulasi…</p>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="mx-auto max-w-[1280px] px-4 py-16 text-center sm:px-6">
        <p className="text-sm text-[#6D6656]">Menyiapkan sesi simulasi…</p>
      </div>
    );
  }

  const currentIndex = Math.min(
    Math.max(0, session.currentIndex),
    Math.max(0, sessionQuestions.length - 1)
  );
  const current = sessionQuestions[currentIndex];
  if (!current) {
    return (
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6">
        <Alert variant="error">
          Sesi simulasi tidak valid. Silakan mulai ulang dari halaman Simulasi UAS.
        </Alert>
        <Button asChild className="mt-4">
          <Link href="/simulasi-uas">Kembali ke Simulasi UAS</Link>
        </Button>
      </div>
    );
  }

  const answeredCount = sessionQuestions.filter((q) => hasContent(session.answers[q.id])).length;
  const flaggedCount = sessionQuestions.filter((q) => session.answers[q.id]?.flagged).length;
  const answeredProgress = Math.round((answeredCount / sessionQuestions.length) * 100);
  const isTimeLow = remainingSeconds <= 300;

  const currentAnswer = session.answers[current.id];

  return (
    <div className="min-h-screen bg-[#F4EEDF]">
      {/* Exam top bar */}
      <div className="sticky top-14 z-30 border-b border-[#E6DDCA] bg-[#FFFCF4]">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-[#24343C]">{session.title}</p>
            <p className="text-xs text-[#6D6656]">
              Soal {currentIndex + 1} dari {sessionQuestions.length} · {answeredCount} terjawab
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 font-mono text-sm font-semibold tabular-nums",
                isTimeLow
                  ? "border-[#EED2D2] bg-[#FDF3F3] text-[#B64A4A]"
                  : "border-[#D8D0BE] bg-[#E9EFE8] text-[#2E5A6B]"
              )}
              role="timer"
              aria-live="off"
            >
              <Timer className="h-3.5 w-3.5" aria-hidden="true" />
              {formatDurationMinutes(remainingSeconds)}
            </span>
            <Button asChild variant="ghost" size="sm">
              <Link href="/simulasi-uas">
                <Save className="h-3.5 w-3.5" aria-hidden="true" /> Simpan & keluar
              </Link>
            </Button>
          </div>
        </div>
        <Progress value={answeredProgress} className="h-1 rounded-none" />
      </div>

      <div className="mx-auto grid max-w-[1280px] gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[minmax(0,1fr)_248px]">
        {/* Question panel */}
        <div className="min-w-0">
          {isTimeLow ? (
            <Alert variant="warning" className="mb-4">
              <span className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                Waktu tersisa kurang dari 5 menit. Jawaban akan dikumpulkan otomatis saat waktu
                habis.
              </span>
            </Alert>
          ) : null}

          <div className="rounded-lg border border-[#E6DDCA] bg-[#FFFCF4] p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <Badge variant="default">Nomor {currentIndex + 1}</Badge>
              <Button
                type="button"
                variant={currentAnswer?.flagged ? "secondary" : "ghost"}
                size="sm"
                aria-pressed={Boolean(currentAnswer?.flagged)}
                onClick={() =>
                  updateExamAnswer(current.id, { flagged: !currentAnswer?.flagged })
                }
              >
                <Flag
                  className={cn(
                    "h-3.5 w-3.5",
                    currentAnswer?.flagged ? "fill-[#A66A2C] text-[#A66A2C]" : ""
                  )}
                  aria-hidden="true"
                />
                {currentAnswer?.flagged ? "Ditandai" : "Tandai soal"}
              </Button>
            </div>

            <div className="mt-3">
              <QuestionBadges question={current} />
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#24343C]">{current.question}</p>

            {current.code ? (
              <div className="mt-3">
                <CodeBlock code={current.code} title="Kode soal" maxHeight={380} />
              </div>
            ) : null}

            {current.hint ? (
              <p className="mt-3 rounded-md border border-[#ECD9C4] bg-[#FDF7F0] px-3 py-2 text-xs text-[#7A4E1E]">
                <strong className="font-semibold">Petunjuk:</strong> {current.hint}
              </p>
            ) : null}

            <div className="mt-4">
              <QuestionAnswerForm
                question={current}
                answer={currentAnswer}
                onChange={(patch) => updateExamAnswer(current.id, patch)}
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#E6DDCA] pt-4">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                disabled={currentIndex === 0}
                onClick={() => setExamCurrentIndex(currentIndex - 1)}
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Sebelumnya
              </Button>
              <span className="text-xs text-[#9A9280]">
                {current.points} poin · Jawaban tersimpan otomatis
              </span>
              {currentIndex < sessionQuestions.length - 1 ? (
                <Button
                  type="button"
                  size="sm"
                  onClick={() => setExamCurrentIndex(currentIndex + 1)}
                >
                  Berikutnya <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
              ) : (
                <Button type="button" size="sm" onClick={() => setConfirmOpen(true)}>
                  <Send className="h-3.5 w-3.5" aria-hidden="true" /> Kumpulkan
                </Button>
              )}
            </div>
          </div>

          <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Kumpulkan jawaban simulasi?</DialogTitle>
                <DialogDescription>
                  Anda telah menjawab {answeredCount} dari {sessionQuestions.length} soal.
                  {flaggedCount > 0 ? ` Masih ada ${flaggedCount} soal bertanda.` : ""} Setelah
                  dikumpulkan, jawaban tidak dapat diubah lagi.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button type="button" variant="secondary" onClick={() => setConfirmOpen(false)}>
                  Periksa lagi
                </Button>
                <Button type="button" onClick={submitExam}>
                  Ya, kumpulkan
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Navigation panel */}
        <aside className="space-y-4 lg:sticky lg:top-32 lg:self-start">
          <div className="rounded-lg border border-[#E6DDCA] bg-[#FFFCF4] p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#6D6656]">
              Navigasi Soal
            </p>
            <Select
              label="Lompat ke soal"
              hideLabel
              value={String(currentIndex)}
              onChange={(value) => setExamCurrentIndex(Number(value))}
              options={sessionQuestions.map((q, index) => {
                const answered = hasContent(session.answers[q.id]);
                const flagged = session.answers[q.id]?.flagged;
                const status = flagged ? "ditandai" : answered ? "terjawab" : "belum";
                return {
                  value: String(index),
                  label: `Soal ${index + 1} — ${status}`,
                };
              })}
              className="mt-3"
            />
            <div className="mt-2 grid grid-cols-6 gap-1.5 lg:grid-cols-5">
              {sessionQuestions.map((q, index) => {
                const answered = hasContent(session.answers[q.id]);
                const flagged = session.answers[q.id]?.flagged;
                const isCurrent = index === currentIndex;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setExamCurrentIndex(index)}
                    aria-label={`Soal ${index + 1}${answered ? ", terjawab" : ""}${
                      flagged ? ", ditandai" : ""
                    }`}
                    aria-current={isCurrent ? "true" : undefined}
                    className={cn(
                      "relative flex h-8 items-center justify-center rounded-md border text-xs font-medium transition-colors",
                      isCurrent
                        ? "border-[#2E5A6B] bg-[#2E5A6B] text-white"
                        : answered
                          ? "border-[#CBE3D8] bg-[#EFF8F4] text-[#3F7A5E] hover:border-[#3F7A5E]"
                          : "border-[#E6DDCA] bg-[#FFFCF4] text-[#6D6656] hover:border-[#CBBFA8]"
                    )}
                  >
                    {index + 1}
                    {flagged ? (
                      <span
                        className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-[#A66A2C]"
                        aria-hidden="true"
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>

            <dl className="mt-4 space-y-1.5 border-t border-[#E6DDCA] pt-3 text-xs text-[#6D6656]">
              <div className="flex items-center justify-between">
                <dt>Terjawab</dt>
                <dd className="font-medium text-[#24343C]">{answeredCount}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt>Ditandai</dt>
                <dd className="font-medium text-[#24343C]">{flaggedCount}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt>Belum dijawab</dt>
                <dd className="font-medium text-[#24343C]">
                  {sessionQuestions.length - answeredCount}
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-lg border border-[#E6DDCA] bg-[#FFFCF4] p-4">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-[#24343C]">
              <Clock className="h-3.5 w-3.5 text-[#2E5A6B]" aria-hidden="true" /> Waktu tersisa
            </p>
            <p
              className={cn(
                "mt-1 font-mono text-lg font-semibold tabular-nums",
                isTimeLow ? "text-[#B64A4A]" : "text-[#2E5A6B]"
              )}
            >
              {formatDurationMinutes(remainingSeconds)}
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-[#9A9280]">
              Timer berjalan berdasarkan waktu mulai sesi dan tetap akurat setelah refresh.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}