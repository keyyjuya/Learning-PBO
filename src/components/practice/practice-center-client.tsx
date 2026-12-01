"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpDown,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Filter,
  RotateCcw,
  Search,
  X,
} from "lucide-react";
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
import { Select } from "@/components/ui/select";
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

const DIFFICULTY_ORDER: Record<Difficulty, number> = { easy: 0, medium: 1, hard: 2 };

type StatusFilter = "all" | "unanswered" | "correct" | "incorrect" | "bookmarked";
type SortMode = "default" | "points" | "difficulty";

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
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [sortMode, setSortMode] = useState<SortMode>("default");
  const [query, setQuery] = useState("");

  const practiceAttempts = useLearningStore((s) => s.practiceAttempts);
  const bookmarkedQuestions = useLearningStore((s) => s.bookmarkedQuestions);
  const toggleBookmarkQuestion = useLearningStore((s) => s.toggleBookmarkQuestion);
  const recordPracticeAttempt = useLearningStore((s) => s.recordPracticeAttempt);

  const [answers, setAnswers] = useState<Record<string, ExamAnswerRecord>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    const result = questions.filter((question) => {
      if (chapterFilter !== "all" && question.chapterId !== chapterFilter) return false;
      if (typeFilter !== "all" && question.type !== typeFilter) return false;
      if (difficultyFilter !== "all" && question.difficulty !== difficultyFilter) return false;

      const attempt = practiceAttempts[question.id];
      if (statusFilter === "unanswered" && attempt) return false;
      if (statusFilter === "correct" && attempt?.isCorrect !== true) return false;
      if (statusFilter === "incorrect" && attempt?.isCorrect !== false) return false;
      if (statusFilter === "bookmarked" && !bookmarkedQuestions.includes(question.id)) return false;

      if (normalized) {
        const haystack = `${question.id} ${question.question} ${question.learningObjective}`.toLowerCase();
        if (!haystack.includes(normalized)) return false;
      }
      return true;
    });

    if (sortMode === "points") {
      return [...result].sort((a, b) => b.points - a.points);
    }
    if (sortMode === "difficulty") {
      return [...result].sort(
        (a, b) => DIFFICULTY_ORDER[a.difficulty] - DIFFICULTY_ORDER[b.difficulty]
      );
    }
    return result;
  }, [
    questions,
    chapterFilter,
    typeFilter,
    difficultyFilter,
    statusFilter,
    sortMode,
    query,
    practiceAttempts,
    bookmarkedQuestions,
  ]);

  const attemptedCount = filtered.filter((question) => practiceAttempts[question.id]).length;
  const progress = filtered.length > 0 ? Math.round((attemptedCount / filtered.length) * 100) : 0;
  const filtersActive =
    chapterFilter !== "all" ||
    typeFilter !== "all" ||
    difficultyFilter !== "all" ||
    statusFilter !== "all" ||
    sortMode !== "default" ||
    query.trim().length > 0;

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
    setStatusFilter("all");
    setSortMode("default");
    setQuery("");
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[272px_minmax(0,1fr)]">
      {/* Filters */}
      <aside className="space-y-4 lg:sticky lg:top-20 lg:self-start">
        <div className="rounded-xl border border-[#E6DDCA] bg-[#FFFCF4] p-4 shadow-[0_1px_2px_rgba(23,33,43,0.03)]">
          <div className="flex items-center justify-between">
            <p className="flex items-center gap-1.5 text-sm font-semibold text-[#24343C]">
              <Filter className="h-4 w-4 text-[#2E5A6B]" aria-hidden="true" /> Filter Latihan
            </p>
            {filtersActive ? (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-medium text-[#6D6656] hover:text-[#2E5A6B]"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" /> Reset
              </button>
            ) : null}
          </div>

          <div className="mt-3">
            <label htmlFor="cari-soal" className="mb-1.5 block text-xs font-medium text-[#6D6656]">
              Cari soal
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#9A9280]"
                aria-hidden="true"
              />
              <input
                id="cari-soal"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Kata kunci atau ID…"
                className="h-9 w-full rounded-md border border-[#E6DDCA] bg-[#FFFCF4] pl-8 pr-3 text-sm text-[#24343C] placeholder:text-[#9A9280] transition-colors hover:border-[#CBBFA8] focus-visible:border-[#2E5A6B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5A6B]/25"
              />
            </div>
          </div>

          {!lockChapter ? (
            <div className="mt-3">
              <Select
                id="filter-chapter"
                label="Bab / Modul"
                value={chapterFilter}
                onChange={setChapterFilter}
                options={[
                  { value: "all", label: "Semua modul" },
                  ...ALL_CHAPTERS.map((chapter) => ({
                    value: chapter.id,
                    label: `Modul ${chapter.number} — ${chapter.title}`,
                  })),
                ]}
              />
            </div>
          ) : null}

          <div className="mt-3">
            <Select
              id="filter-type"
              label="Jenis soal"
              value={typeFilter}
              onChange={setTypeFilter}
              options={[
                { value: "all", label: "Semua jenis" },
                ...ALL_TYPES.map((type) => ({
                  value: type,
                  label: QUESTION_TYPE_LABELS[type],
                })),
              ]}
            />
          </div>

          <div className="mt-3">
            <Select
              id="filter-difficulty"
              label="Tingkat kesulitan"
              value={difficultyFilter}
              onChange={setDifficultyFilter}
              options={[
                { value: "all", label: "Semua tingkat" },
                ...DIFFICULTIES.map((difficulty) => ({
                  value: difficulty,
                  label: DIFFICULTY_LABEL[difficulty],
                })),
              ]}
            />
          </div>

          <div className="mt-3">
            <Select
              id="filter-status"
              label="Status pengerjaan"
              value={statusFilter}
              onChange={(value) => setStatusFilter(value as StatusFilter)}
              options={[
                { value: "all", label: "Semua status" },
                { value: "unanswered", label: "Belum dikerjakan" },
                { value: "correct", label: "Sudah benar" },
                { value: "incorrect", label: "Masih salah" },
                { value: "bookmarked", label: "Disimpan" },
              ]}
            />
          </div>
        </div>

        <div className="rounded-xl border border-[#E6DDCA] bg-[#F4EEDF] p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#6D6656]">
            Progres latihan
          </p>
          <div className="mt-2 flex items-center justify-between text-sm">
            <span className="text-[#24343C]">
              {attemptedCount}/{filtered.length} soal
            </span>
            <span className="font-medium text-[#2E5A6B]">{progress}%</span>
          </div>
          <Progress value={progress} className="mt-2" />
          <div className="mt-3 flex items-center justify-between border-t border-[#E6DDCA] pt-2.5 text-[11px] text-[#6D6656]">
            <span className="inline-flex items-center gap-1">
              <BookmarkCheck className="h-3 w-3 text-[#2E5A6B]" aria-hidden="true" /> Disimpan
            </span>
            <span className="font-medium text-[#24343C]">{bookmarkedQuestions.length}</span>
          </div>
        </div>
      </aside>

      {/* Question list */}
      <div className="min-w-0 space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <p className="text-sm text-[#6D6656]">
            Menampilkan <span className="font-semibold text-[#24343C]">{filtered.length}</span> soal
            latihan.
          </p>
          <Select
            label="Urutkan"
            hideLabel
            value={sortMode}
            onChange={(value) => setSortMode(value as SortMode)}
            icon={ArrowUpDown}
            options={[
              { value: "default", label: "Urutan default" },
              { value: "points", label: "Poin tertinggi" },
              { value: "difficulty", label: "Termudah dulu" },
            ]}
            className="sm:w-[190px]"
          />
        </div>

        {filtered.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center gap-2 py-12 text-center">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E9EFE8] text-[#2E5A6B]">
                <X className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="text-sm font-medium text-[#24343C]">Tidak ada soal yang cocok</p>
              <p className="max-w-sm text-sm text-[#6D6656]">
                Coba ubah kata kunci atau pilihan filter Anda.
              </p>
              <Button type="button" variant="secondary" size="sm" onClick={handleResetFilters}>
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Reset filter
              </Button>
            </CardContent>
          </Card>
        ) : null}

        {filtered.map((question, index) => {
          const answer = answers[question.id];
          const isRevealed = revealed[question.id];
          const attempt = practiceAttempts[question.id];
          const isBookmarked = bookmarkedQuestions.includes(question.id);
          const correct = isObjectiveQuestion(question)
            ? evaluateObjectiveQuestion(question, answer)
            : undefined;

          return (
            <Card key={question.id} className="overflow-hidden">
              <CardHeader className="border-b border-[#EFE7D6] pb-3">
                <div className="flex items-start justify-between gap-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#E9EFE8] text-xs font-semibold text-[#2E5A6B]">
                      {index + 1}
                    </span>
                    <span>
                      Soal
                      <span className="ml-2 font-mono text-xs font-normal text-[#9A9280]">
                        {question.id}
                      </span>
                    </span>
                  </CardTitle>
                  <div className="flex items-center gap-1.5">
                    {attempt ? (
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 text-xs font-medium",
                          attempt.isCorrect === true && "text-[#3F7A5E]",
                          attempt.isCorrect === false && "text-[#B64A4A]",
                          attempt.isCorrect === null && "text-[#6D6656]"
                        )}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        {attempt.isCorrect === null ? "Dikerjakan" : "Dicek"}
                      </span>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => toggleBookmarkQuestion(question.id)}
                      aria-pressed={isBookmarked}
                      aria-label={isBookmarked ? "Hapus dari soal disimpan" : "Simpan soal ini"}
                      className={cn(
                        "inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border transition-colors",
                        isBookmarked
                          ? "border-[#D8D0BE] bg-[#E9EFE8] text-[#2E5A6B]"
                          : "border-[#E6DDCA] bg-[#FFFCF4] text-[#9A9280] hover:border-[#CBBFA8] hover:text-[#2E5A6B]"
                      )}
                    >
                      {isBookmarked ? (
                        <BookmarkCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>
                <div className="pt-2">
                  <QuestionBadges question={question} />
                </div>
              </CardHeader>
              <CardContent className="space-y-3 pt-4">
                <p className="text-sm leading-relaxed text-[#24343C]">{question.question}</p>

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

                {isRevealed ? <QuestionSolution question={question} isCorrect={correct} /> : null}
              </CardContent>
            </Card>
          );
        })}

        {filtered.length > 0 ? (
          <p className="pt-2 text-center text-xs text-[#9A9280]">
            Semua {filtered.length} soal telah ditampilkan.
          </p>
        ) : null}
      </div>
    </div>
  );
}