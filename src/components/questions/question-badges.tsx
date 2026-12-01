import type { Difficulty, QuestionItem, QuestionSourceType } from "@/types/curriculum";
import { Badge } from "@/components/ui/badge";
import { QUESTION_TYPE_LABELS } from "@/content/assessments/question-bank";

const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  easy: "Mudah",
  medium: "Sedang",
  hard: "Sulit",
};

const DIFFICULTY_VARIANT: Record<Difficulty, "success" | "warning" | "error"> = {
  easy: "success",
  medium: "warning",
  hard: "error",
};

export function sourceLabel(sourceType: QuestionSourceType): string {
  return sourceType === "uas-inspired" ? "Latihan Adaptasi UAS" : "Soal Orisinal";
}

export function QuestionBadges({ question }: { question: QuestionItem }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="default">{QUESTION_TYPE_LABELS[question.type]}</Badge>
      <Badge variant={DIFFICULTY_VARIANT[question.difficulty]}>
        {DIFFICULTY_LABEL[question.difficulty]}
      </Badge>
      <Badge variant="secondary">Modul {question.chapterNumber}</Badge>
      <Badge variant={question.sourceType === "uas-inspired" ? "accent" : "warm"}>
        {sourceLabel(question.sourceType)}
      </Badge>
      <span className="text-xs text-[#9A9280]">{question.points} poin</span>
    </div>
  );
}

export { DIFFICULTY_LABEL };
