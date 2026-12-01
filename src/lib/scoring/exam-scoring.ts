import { normalizeOutputAnswer } from "@/lib/utils";
import type {
  ChapterBreakdown,
  ExamAnswerRecord,
  ExamResult,
  QuestionItem,
} from "@/types/curriculum";

export function isObjectiveQuestion(q: QuestionItem): boolean {
  return (
    q.type === "multiple-choice" ||
    q.type === "predict-output" ||
    q.type === "find-the-bug" ||
    q.type === "complete-code"
  );
}

export function evaluateObjectiveQuestion(
  q: QuestionItem,
  answer: ExamAnswerRecord | undefined
): boolean {
  if (!answer) return false;

  if (q.type === "multiple-choice" || q.type === "find-the-bug") {
    if (typeof q.correctOptionIndex !== "number") return false;
    return answer.selectedOptionIndex === q.correctOptionIndex;
  }

  if (q.type === "predict-output") {
    if (typeof q.correctOptionIndex === "number" && typeof answer.selectedOptionIndex === "number") {
      return answer.selectedOptionIndex === q.correctOptionIndex;
    }
    const raw = normalizeOutputAnswer(answer.textAnswer ?? "");
    if (!raw) return false;
    const accepted = (q.acceptedAnswers ?? [q.modelAnswer]).map((a) => normalizeOutputAnswer(a));
    return accepted.includes(raw);
  }

  if (q.type === "complete-code") {
    if (q.blanks && q.blanks.length > 0) {
      const blanksInput = answer.blankAnswers ?? {};
      return q.blanks.every((blank) => {
        const userVal = (blanksInput[blank.id] ?? "").trim();
        return blank.acceptedAnswers.some((acc) => acc.trim() === userVal);
      });
    }
    const raw = (answer.textAnswer ?? "").trim();
    const accepted = (q.acceptedAnswers ?? [q.modelAnswer]).map((a) => a.trim());
    return accepted.includes(raw);
  }

  return false;
}

export function calculateExamResult(params: {
  id: string;
  title: string;
  questions: QuestionItem[];
  answers: Record<string, ExamAnswerRecord>;
  durationUsedSeconds: number;
}): ExamResult {
  const { id, title, questions, answers, durationUsedSeconds } = params;

  let autoGradedCount = 0;
  let autoCorrectCount = 0;
  let manualReviewCount = 0;
  let earnedAutoPoints = 0;
  let maxAutoPoints = 0;
  let maxTotalPoints = 0;

  const chapterMap = new Map<string, ChapterBreakdown>();

  for (const q of questions) {
    maxTotalPoints += q.points;
    const ans = answers[q.id];

    let breakdown = chapterMap.get(q.chapterId);
    if (!breakdown) {
      breakdown = {
        chapterId: q.chapterId,
        chapterNumber: q.chapterNumber,
        totalQuestions: 0,
        autoGradedQuestions: 0,
        autoCorrect: 0,
        earnedPoints: 0,
        maxPoints: 0,
      };
      chapterMap.set(q.chapterId, breakdown);
    }

    breakdown.totalQuestions += 1;

    if (isObjectiveQuestion(q)) {
      autoGradedCount += 1;
      maxAutoPoints += q.points;
      breakdown.autoGradedQuestions += 1;
      breakdown.maxPoints += q.points;

      const correct = evaluateObjectiveQuestion(q, ans);
      if (correct) {
        autoCorrectCount += 1;
        earnedAutoPoints += q.points;
        breakdown.autoCorrect += 1;
        breakdown.earnedPoints += q.points;
      }
    } else {
      manualReviewCount += 1;
    }
  }

  const chapterBreakdown = Array.from(chapterMap.values()).sort(
    (a, b) => a.chapterNumber - b.chapterNumber
  );

  const percentageAuto =
    maxAutoPoints > 0 ? Math.round((earnedAutoPoints / maxAutoPoints) * 100) : 0;

  return {
    id,
    title,
    submittedAt: Date.now(),
    durationUsedSeconds,
    totalQuestions: questions.length,
    autoGradedCount,
    autoCorrectCount,
    manualReviewCount,
    earnedAutoPoints,
    maxAutoPoints,
    maxTotalPoints,
    percentageAuto,
    answers,
    questionIds: questions.map((q) => q.id),
    chapterBreakdown,
  };
}
