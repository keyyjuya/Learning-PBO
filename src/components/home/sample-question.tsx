"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Lightbulb, RotateCcw, XCircle } from "lucide-react";
import type { QuestionItem } from "@/types/curriculum";
import { CodeBlock } from "@/components/code/code-block";
import { cn } from "@/lib/utils";

export function SampleQuestion({ question }: { question: QuestionItem }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);

  const isCorrect = checked && selected === question.correctOptionIndex;

  function reset() {
    setSelected(null);
    setChecked(false);
  }

  return (
    <div className="board-card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6DDCA] bg-[#F4EEDF]/70 px-4 py-2.5 sm:px-5">
        <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#5C7F6D]">
          <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" /> Coba satu soal
        </p>
        <span className="rounded-full border border-[#E6DDCA] bg-[#FFFCF4] px-2.5 py-0.5 text-[11px] text-[#6D6656]">
          {question.chapterNumber ? `Bab ${String(question.chapterNumber).padStart(2, "0")}` : "Latihan"}
        </span>
      </div>

      <div className="p-4 sm:p-5">
        <p className="text-sm leading-relaxed text-[#24343C] sm:text-[15px]">{question.question}</p>

        {question.code ? (
          <div className="mt-3">
            <CodeBlock code={question.code} title="Soal.java" maxHeight={240} />
          </div>
        ) : null}

        <div className="mt-4 grid gap-2">
          {question.options?.map((option, index) => {
            const isSelected = selected === index;
            const isAnswer = checked && index === question.correctOptionIndex;
            const isWrongPick = checked && isSelected && index !== question.correctOptionIndex;
            return (
              <button
                key={index}
                type="button"
                disabled={checked}
                onClick={() => setSelected(index)}
                className={cn(
                  "flex w-full cursor-pointer items-start gap-2.5 rounded-lg border px-3 py-2.5 text-left text-sm transition-colors",
                  isAnswer && "border-[#BFDCCB] bg-[#EFF8F4] text-[#1F4A38]",
                  isWrongPick && "border-[#E6C3C3] bg-[#FDF3F3] text-[#7A2E2E]",
                  !isAnswer && !isWrongPick && isSelected && "border-[#AFC2B6] bg-[#EAF0E9] text-[#24343C]",
                  !isAnswer && !isWrongPick && !isSelected && "border-[#E6DDCA] bg-[#FFFCF4] text-[#4A5560] hover:border-[#CBBFA8]",
                  checked && "cursor-default"
                )}
              >
                <span
                  className={cn(
                    "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[10px] font-semibold",
                    isAnswer
                      ? "border-[#7FB08F] bg-[#3F7A5E] text-white"
                      : isWrongPick
                        ? "border-[#C98B8B] bg-[#B64A4A] text-white"
                        : isSelected
                          ? "border-[#2E5A6B] bg-[#2E5A6B] text-white"
                          : "border-[#D4C9B2] text-[#6D6656]"
                  )}
                >
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="leading-relaxed">{option}</span>
              </button>
            );
          })}
        </div>

        {checked ? (
          <div
            role="status"
            className={cn(
              "mt-3 rounded-lg border px-3.5 py-2.5 text-sm",
              isCorrect
                ? "border-[#BFDCCB] bg-[#EFF8F4] text-[#1F4A38]"
                : "border-[#E6C3C3] bg-[#FDF3F3] text-[#7A2E2E]"
            )}
          >
            <p className="flex items-center gap-2 font-medium">
              {isCorrect ? (
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              ) : (
                <XCircle className="h-4 w-4" aria-hidden="true" />
              )}
              {isCorrect ? "Tepat!" : "Belum tepat"}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#4A5560]">{question.explanation}</p>
          </div>
        ) : null}

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {!checked ? (
            <button
              type="button"
              onClick={() => setChecked(true)}
              disabled={selected === null}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-md bg-[#2E5A6B] px-4 text-sm font-medium text-white transition-colors hover:bg-[#244B59] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Periksa Jawaban
            </button>
          ) : (
            <button
              type="button"
              onClick={reset}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-md border border-[#E6DDCA] bg-[#FFFCF4] px-4 text-sm font-medium text-[#24343C] transition-colors hover:bg-[#F4EEDF]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Coba Lagi
            </button>
          )}
          <Link
            href="/latihan"
            className="inline-flex items-center gap-1 text-sm font-medium text-[#2E5A6B] hover:underline"
          >
            Lihat semua soal <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}