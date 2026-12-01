import { BookMarked, CheckCircle2, Lightbulb, ListChecks } from "lucide-react";
import type { QuestionItem } from "@/types/curriculum";
import { CodeBlock } from "@/components/code/code-block";
import { isObjectiveQuestion } from "@/lib/scoring/exam-scoring";

export function QuestionSolution({
  question,
  isCorrect,
}: {
  question: QuestionItem;
  isCorrect?: boolean;
}) {
  const correctOptionText =
    typeof question.correctOptionIndex === "number" && question.options
      ? question.options[question.correctOptionIndex]
      : null;

  return (
    <div className="space-y-3 rounded-md border border-[#E6DDCA] bg-[#F4EEDF] p-4">
      <div className="flex items-center gap-2">
        {typeof isCorrect === "boolean" ? (
          <span
            className={
              isCorrect
                ? "inline-flex items-center gap-1.5 text-sm font-medium text-[#3F7A5E]"
                : "inline-flex items-center gap-1.5 text-sm font-medium text-[#B64A4A]"
            }
          >
            {isCorrect ? "✓ Jawaban benar" : "✕ Jawaban belum tepat"}
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2E5A6B]">
            <Lightbulb className="h-4 w-4" aria-hidden="true" /> Pembahasan & jawaban
          </span>
        )}
        {isObjectiveQuestion(question) ? (
          <span className="text-xs text-[#9A9280]">Dinilai otomatis</span>
        ) : (
          <span className="text-xs text-[#9A9280]">Evaluasi berbasis rubrik</span>
        )}
      </div>

      {correctOptionText ? (
        <p className="text-sm text-[#24343C]">
          <span className="font-semibold">Jawaban benar:</span>{" "}
          <span className="font-mono text-xs">{correctOptionText}</span>
        </p>
      ) : null}

      {question.type === "complete-code" && question.blanks ? (
        <div className="text-sm text-[#24343C]">
          <span className="font-semibold">Isian benar:</span>
          <ul className="mt-1 space-y-0.5">
            {question.blanks.map((blank) => (
              <li key={blank.id} className="text-xs text-[#4A5560]">
                {blank.label} → <span className="font-mono">{blank.acceptedAnswers.join(" / ")}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {question.fixedCode ? (
        <div>
          <p className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#3F7A5E]">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /> Perbaikan kode
          </p>
          <CodeBlock code={question.fixedCode} title="Kode diperbaiki" showLineNumbers={false} />
        </div>
      ) : null}

      <div>
        <p className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#24343C]">
          <BookMarked className="h-3.5 w-3.5 text-[#2E5A6B]" aria-hidden="true" /> Jawaban acuan
        </p>
        {question.modelAnswer.includes("\n") || question.type === "implementation" ? (
          <CodeBlock code={question.modelAnswer} title="Model jawaban" showLineNumbers={false} />
        ) : (
          <p className="text-sm leading-relaxed text-[#3B4750]">{question.modelAnswer}</p>
        )}
      </div>

      {question.rubric && question.rubric.length > 0 ? (
        <div>
          <p className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#24343C]">
            <ListChecks className="h-3.5 w-3.5 text-[#5C7F6D]" aria-hidden="true" /> Rubrik penilaian
          </p>
          <ul className="space-y-1">
            {question.rubric.map((item, index) => (
              <li key={index} className="flex gap-2 text-xs leading-relaxed text-[#4A5560]">
                <span aria-hidden="true">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="border-t border-[#E6DDCA] pt-3">
        <p className="text-xs font-semibold text-[#24343C]">Pembahasan</p>
        <p className="mt-1 text-sm leading-relaxed text-[#4A5560]">{question.explanation}</p>
        <p className="mt-2 text-xs text-[#9A9280]">Referensi: {question.referenceNote}</p>
      </div>
    </div>
  );
}
