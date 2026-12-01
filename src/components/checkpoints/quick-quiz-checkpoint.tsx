"use client";

import { useState } from "react";
import { RotateCcw, Send } from "lucide-react";
import type { QuickQuizCheckpoint } from "@/types/curriculum";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLearningStore } from "@/stores/useLearningStore";
import { CheckpointShell, type CheckpointFeedback } from "./checkpoint-shell";

export function QuickQuizCheckpointWidget({
  checkpoint,
}: {
  checkpoint: QuickQuizCheckpoint;
}) {
  const markCheckpointCompleted = useLearningStore((s) => s.markCheckpointCompleted);
  const [selected, setSelected] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<CheckpointFeedback | null>(null);

  function submit() {
    if (selected === null) {
      setFeedback({ status: "info", message: "Pilih salah satu opsi jawaban." });
      return;
    }
    const isCorrect = selected === checkpoint.correctIndex;
    setFeedback({
      status: isCorrect ? "correct" : "incorrect",
      message: isCorrect ? "Jawaban benar!" : "Jawaban belum tepat.",
    });
    if (isCorrect) markCheckpointCompleted(checkpoint.id, true);
  }

  function reset() {
    setSelected(null);
    setFeedback(null);
  }

  return (
    <CheckpointShell
      kindLabel="Kuis Singkat"
      title={checkpoint.title}
      prompt={checkpoint.question}
      feedback={feedback}
      explanation={checkpoint.explanation}
      footer={
        <>
          <Button type="button" size="sm" onClick={submit}>
            <Send className="h-3.5 w-3.5" aria-hidden="true" /> Periksa Jawaban
          </Button>
          <Button type="button" size="sm" variant="ghost" onClick={reset}>
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Coba Lagi
          </Button>
        </>
      }
    >
      <fieldset className="space-y-2">
        <legend className="sr-only">Pilih jawaban</legend>
        {checkpoint.options.map((option, index) => (
          <label
            key={index}
            className={cn(
              "flex cursor-pointer items-start gap-2.5 rounded-md border bg-[#FFFCF4] px-3 py-2 text-sm transition-colors",
              selected === index
                ? "border-[#2E5A6B] ring-1 ring-[#2E5A6B]"
                : "border-[#E6DDCA] hover:border-[#CBBFA8]"
            )}
          >
            <input
              type="radio"
              name={checkpoint.id}
              className="mt-0.5"
              checked={selected === index}
              onChange={() => setSelected(index)}
            />
            <span className="text-[#24343C]">{option}</span>
          </label>
        ))}
      </fieldset>
    </CheckpointShell>
  );
}
