"use client";

import type { ExamAnswerRecord, QuestionItem } from "@/types/curriculum";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

interface QuestionAnswerFormProps {
  question: QuestionItem;
  answer: ExamAnswerRecord | undefined;
  onChange: (patch: Partial<ExamAnswerRecord>) => void;
  disabled?: boolean;
}

function OptionList({
  question,
  answer,
  onChange,
  disabled,
}: QuestionAnswerFormProps) {
  const options = question.options ?? [];
  return (
    <fieldset className="space-y-2">
      <legend className="sr-only">Pilih jawaban</legend>
      {options.map((option, index) => (
        <label
          key={index}
          className={cn(
            "flex cursor-pointer items-start gap-2.5 rounded-md border bg-[#FFFCF4] px-3 py-2.5 text-sm transition-colors",
            answer?.selectedOptionIndex === index
              ? "border-[#2E5A6B] ring-1 ring-[#2E5A6B]"
              : "border-[#E6DDCA] hover:border-[#CBBFA8]",
            disabled && "cursor-not-allowed opacity-70"
          )}
        >
          <input
            type="radio"
            name={`q-${question.id}`}
            className="mt-0.5"
            checked={answer?.selectedOptionIndex === index}
            disabled={disabled}
            onChange={() => onChange({ selectedOptionIndex: index })}
          />
          <span className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-[#24343C]">
            {option}
          </span>
        </label>
      ))}
    </fieldset>
  );
}

export function QuestionAnswerForm({
  question,
  answer,
  onChange,
  disabled,
}: QuestionAnswerFormProps) {
  switch (question.type) {
    case "multiple-choice":
    case "find-the-bug":
      return (
        <OptionList
          question={question}
          answer={answer}
          onChange={onChange}
          disabled={disabled}
        />
      );

    case "predict-output":
      if (question.options && question.options.length > 0) {
        return (
          <OptionList
            question={question}
            answer={answer}
            onChange={onChange}
            disabled={disabled}
          />
        );
      }
      return (
        <div>
          <label
            htmlFor={`q-${question.id}-text`}
            className="text-xs font-medium text-[#6D6656]"
          >
            Tulis output eksak
          </label>
          <Textarea
            id={`q-${question.id}-text`}
            value={answer?.textAnswer ?? ""}
            disabled={disabled}
            onChange={(event) => onChange({ textAnswer: event.target.value })}
            rows={3}
            spellCheck={false}
            className="mt-1.5 font-mono text-xs"
            placeholder="Tulis output baris demi baris…"
          />
        </div>
      );

    case "complete-code":
      if (question.blanks && question.blanks.length > 0) {
        return (
          <div className="grid gap-3 sm:grid-cols-2">
            {question.blanks.map((blank) => (
              <div key={blank.id}>
                <label
                  htmlFor={`q-${question.id}-${blank.id}`}
                  className="text-xs font-medium text-[#6D6656]"
                >
                  {blank.label}
                </label>
                <Input
                  id={`q-${question.id}-${blank.id}`}
                  value={answer?.blankAnswers?.[blank.id] ?? ""}
                  disabled={disabled}
                  autoComplete="off"
                  onChange={(event) =>
                    onChange({
                      blankAnswers: {
                        ...(answer?.blankAnswers ?? {}),
                        [blank.id]: event.target.value,
                      },
                    })
                  }
                  className="mt-1.5 font-mono text-xs"
                  placeholder="Jawaban…"
                />
              </div>
            ))}
          </div>
        );
      }
      return (
        <Textarea
          value={answer?.textAnswer ?? ""}
          disabled={disabled}
          onChange={(event) => onChange({ textAnswer: event.target.value })}
          rows={4}
          spellCheck={false}
          className="font-mono text-xs"
          aria-label="Jawaban kode"
        />
      );

    case "implementation":
      return (
        <div>
          <label
            htmlFor={`q-${question.id}-impl`}
            className="text-xs font-medium text-[#6D6656]"
          >
            Tulis solusi kode Java Anda
          </label>
          <Textarea
            id={`q-${question.id}-impl`}
            value={answer?.textAnswer ?? ""}
            disabled={disabled}
            onChange={(event) => onChange({ textAnswer: event.target.value })}
            rows={10}
            spellCheck={false}
            className="mt-1.5 min-h-[200px] font-mono text-xs"
            placeholder="public class …"
          />
        </div>
      );

    case "code-analysis":
    case "short-answer":
    default:
      return (
        <div>
          <label
            htmlFor={`q-${question.id}-essay`}
            className="text-xs font-medium text-[#6D6656]"
          >
            Tulis jawaban uraian Anda
          </label>
          <Textarea
            id={`q-${question.id}-essay`}
            value={answer?.textAnswer ?? ""}
            disabled={disabled}
            onChange={(event) => onChange({ textAnswer: event.target.value })}
            rows={6}
            className="mt-1.5 text-sm"
            placeholder="Jelaskan jawaban Anda secara ringkas dan terstruktur…"
          />
        </div>
      );
  }
}
