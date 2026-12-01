"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, ChevronDown, Filter, RotateCcw } from "lucide-react";
import type {
  Difficulty,
  ExamAnswerRecord,
  QuestionItem,
  QuestionType,
} from "@/types/curriculum";
import { ALL_CHAPTERS } from "@/content/chapters";
import { QUESTION_TYPE_LABELS } from "@/content/assessments/question-bank";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CodeBlock } from "@/components/code/code-block";
import { QuestionBadges, DIFFICULTY_LABEL } from "@/components/questions/question-badges";
import { QuestionAnswerForm } from "@/components/questions/question-answer-form";
import { QuestionSolution } from "@/components/questions/question-solution";
import { evaluateObjectiveQuestion, isObjectiveQuestion } from "@/lib/scoring/exam-scoring";
import { useLearningStore } from "@/stores/useLearningStore";
import { cn } from "@/lib/utils";

const ALL_TYPES: QuestionType[] = [
  "multiple-choice",
  "predict-output",
  "find-the-bug",
  "complete-code",
  "code-analysis",
  "short-answer",
  "implementation",
];

const DIFFICULTIES: Difficulty[] = ["easy", "medium", "hard"];

interface PracticeCenterClientProps {
  questions: QuestionItem[];
  initialChapterId?: string;
  lockChapter?: boolean;
}

export function PracticeCenterClient({
  questions,
  initialChapterId = "all",
  lockChapter = false,
}: PracticeCenterClientProps) {
  const [chapterFilter, setChapterFilter] = useState<string>(initialChapterId);
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [difficultyFilter, setDifficultyFilter] = useState<string>("all");

  const practiceAttempts = useLearningStore((s) => s.practiceAttempts);
  const recordPracticeAttempt = useLearningStore((s) => s.recordPracticeAttempt);

  const [answers, setAnswers] = useState<Record<string, ExamAnswerRecord>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const filtered = useMemo(() => {
    return questions.filter((q) => {
      if (chapterFilter !== "all" && q.chapterId !== chapterFilter) return false;
      if (typeFilter !== "all" && q.type !== typeFilter) return false;
      if (difficultyFilter !== "all" && q.difficulty !== difficultyFilter) return false;
      return true;
    });
  }, [questions, chapterFilter, typeFilter, difficultyFilter]);

  const attemptedCount = filtered.filter((q) => practiceAttempts[q.id]).length;
  const progress = filtered.length > 0 ? Math.round((attemptedCount / filtered.length) * 100) : 0;

  function handleCheck(question: QuestionItem) {
    const answer = answers[question.id];
    if (isObjectiveQuestion(question)) {
      const correct = evaluateObjectiveQuestion(question, answer);
      recordPracticeAttempt({
        questionId: question.id,
        chapterId: question.chapterId,
        isCorrect: correct,
        attemptedAt: Date.now(),
      });
    } else {
      recordPracticeAttempt({
        questionId: question.id,
        chapterId: question.chapterId,
        isCorrect: null,
        attemptedAt: Date.now(),
      });
    }
    setRevealed((prev) => ({ ...prev, [question.id]: true }));
  }

  function handleResetFilters() {
    if (!lockChapter) setChapterFilter("all");
    setTypeFilter("all");
    setDifficultyFilter("all");
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
      {/* Filters */}
      <aside className="lg:sticky lg:top-20 lg:self-start">
        <div className="rounded-lg border border-[#E5EAF0] bg-white p-4">
          <p className="flex items-center gap-1.5 text-sm font-semibold text-[#17212B]">
            <Filter className="h-4 w-4 text-[#315E8A]" aria-hidden="true" /> Filter Latihan
          </p>

          {!lockChapter ? (
            <div className="mt-4">
              <label
                htmlFor="filter-chapter"
                className="text-xs font-medium text-[#64748B]"
              >
                Bab / Modul
              </label>
              <select
                id="filter-chapter"
                value={chapterFilter}
                onChange={(event) => setChapterFilter(event.target.value)}
                className="mt-1.5 w-full rounded-md border border-[#E5EAF0] bg-white px-3 py-2 text-sm text-[#17212B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315E8A]"
              >
                <option value="all">Semua modul</option>
                {ALL_CHAPTERS.map((chapter) => (
                  <option key={chapter.id} value={chapter.id}>
                    Modul {chapter.number} — {chapter.title}
                  </option>
                ))}
              </select>
            </div>
          ) : null}

          <div className="mt-4">
            <label htmlFor="filter-type" className="text-xs font-medium text-[#64748B]">
              Jenis soal
            </label>
            <select
              id="filter-type"
              value={typeFilter}
              onChange={(event) => setTypeFilter(event.target.value)}
              className="mt-1.5 w-full rounded-md border border-[#E5EAF0] bg-white px-3 py-2 text-sm text-[#17212B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315E8A]"
            >
              <option value="all">Semua jenis</option>
              {ALL_TYPES.map((type) => (
                <option key={type} value={type}>
                  {QUESTION_TYPE_LABELS[type]}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-4">
            <label
              htmlFor="filter-difficulty"
              className="text-xs font-medium text-[#64748B]"
            >
              Tingkat kesulitan
            </label>
            <select
              id="filter-difficulty"
              value={difficultyFilter}
              onChange={(event) => setDifficultyFilter(event.target.value)}
              className="mt-1.5 w-full rounded-md border border-[#E5EAF0] bg-white px-3 py-2 text-sm text-[#17212B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315E8A]"
            >
              <option value="all">Semua tingkat</option>
              {DIFFICULTIES.map((difficulty) => (
                <option key={difficulty} value={difficulty}>
                  {DIFFICULTY_LABEL[difficulty]}
                </option>
              ))}
            </select>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="mt-4 w-full"
            onClick={handleResetFilters}
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Reset filter
          </Button>
        </div>

        <div className="mt-4 rounded-lg border border-[#E5EAF0] bg-[#F8FAFC] p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
            Progres latihan
          </p>
          <div className="mt-2 flex items-center justify-between text-sm">
            <span className="text-[#17212B]">
              {attemptedCount}/{filtered.length} soal
            </span>
            <span className="font-medium text-[#315E8A]">{progress}%</span>
          </div>
          <Progress value={progress} className="mt-2" />
        </div>
      </aside>

      {/* Question list */}
      <div className="space-y-5">
        <p className="text-sm text-[#64748B]">
          Menampilkan <span className="font-semibold text-[#17212B]">{filtered.length}</span> soal
          latihan.
        </p>

        {filtered.length === 0 ? (
          <Card>
            <CardContent className="py-10 text-center text-sm text-[#64748B]">
              Tidak ada soal yang sesuai filter. Coba ubah pilihan filter Anda.
            </CardContent>
          </Card>
        ) : null}

        {filtered.map((question, index) => {
          const answer = answers[question.id];
          const isRevealed = revealed[question.id];
          const attempt = practiceAttempts[question.id];
          const correct = isObjectiveQuestion(question)
            ? evaluateObjectiveQuestion(question, answer)
            : undefined;

          return (
            <Card key={question.id}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-3">
                  <CardTitle className="text-base">
                    Soal {index + 1}
                    <span className="ml-2 text-xs font-normal text-[#94A3B8]">
                      {question.id}
                    </span>
                  </CardTitle>
                  {attempt ? (
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 text-xs font-medium",
                        attempt.isCorrect === true && "text-[#34765B]",
                        attempt.isCorrect === false && "text-[#B64A4A]",
                        attempt.isCorrect === null && "text-[#64748B]"
                      )}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      {attempt.isCorrect === null ? "Sudah dikerjakan" : "Sudah dicek"}
                    </span>
                  ) : null}
                </div>
                <div className="pt-2">
                  <QuestionBadges question={question} />
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm leading-relaxed text-[#17212B]">{question.question}</p>

                {question.code ? (
                  <CodeBlock code={question.code} title="Kode soal" maxHeight={360} />
                ) : null}

                {question.hint ? (
                  <p className="rounded-md border border-[#ECD9C4] bg-[#FDF7F0] px-3 py-2 text-xs text-[#7A4E1E]">
                    <strong className="font-semibold">Petunjuk:</strong> {question.hint}
                  </p>
                ) : null}

                <QuestionAnswerForm
                  question={question}
                  answer={answer}
                  onChange={(patch) =>
                    setAnswers((prev) => {
                      const existing = prev[question.id] ?? { questionId: question.id, flagged: false };
                      return {
                        ...prev,
                        [question.id]: { ...existing, ...patch, questionId: question.id },
                      };
                    })
                  }
                  disabled={isRevealed}
                />

                <div className="flex flex-wrap gap-2">
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => handleCheck(question)}
                    disabled={isRevealed}
                  >
                    {isRevealed ? "Sudah diperiksa" : "Periksa jawaban"}
                  </Button>
                  {isRevealed ? (
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={() => {
                        setRevealed((prev) => ({ ...prev, [question.id]: false }));
                        setAnswers((prev) => {
                          const next = { ...prev };
                          delete next[question.id];
                          return next;
                        });
                      }}
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Coba lagi
                    </Button>
                  ) : null}
                </div>

                {isRevealed ? (
                  <QuestionSolution question={question} isCorrect={correct} />
                ) : null}
              </CardContent>
            </Card>
          );
        })}

        {filtered.length > 0 ? (
          <p className="flex items-center justify-center gap-1.5 pt-2 text-xs text-[#94A3B8]">
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" /> Semua soal telah ditampilkan
          </p>
        ) : null}
      </div>
    </div>
  );
}
