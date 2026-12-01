import { QUESTIONS_PART_A } from "./part-a";
import { QUESTIONS_PART_B } from "./part-b";
import { EXTRA_CHAPTER_DRILLS } from "./extra-drills";
import type { QuestionItem, QuestionType } from "@/types/curriculum";

export const UAS_QUESTIONS: QuestionItem[] = [
  ...QUESTIONS_PART_A,
  ...QUESTIONS_PART_B,
];

export const ALL_QUESTIONS: QuestionItem[] = [
  ...UAS_QUESTIONS,
  ...EXTRA_CHAPTER_DRILLS,
];

export function getQuestionsByChapter(chapterId: string): QuestionItem[] {
  return ALL_QUESTIONS.filter((q) => q.chapterId === chapterId);
}

export function getQuestionById(id: string): QuestionItem | undefined {
  return ALL_QUESTIONS.find((q) => q.id === id);
}

export function getQuestionsByIds(ids: string[]): QuestionItem[] {
  const map = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));
  return ids.map((id) => map.get(id)).filter((q): q is QuestionItem => Boolean(q));
}

export const QUESTION_TYPE_LABELS: Record<QuestionType, string> = {
  "multiple-choice": "Pilihan Ganda",
  "predict-output": "Prediksi Output",
  "find-the-bug": "Debugging / Cari Bug",
  "complete-code": "Lengkapi Kode",
  "code-analysis": "Analisis Kode",
  "short-answer": "Uraian Konsep",
  implementation: "Implementasi Kode",
};
