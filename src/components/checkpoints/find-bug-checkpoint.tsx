"use client";

import { useState } from "react";
import { Lightbulb, RotateCcw, Send } from "lucide-react";
import type { FindBugCheckpoint } from "@/types/curriculum";
import { Button } from "@/components/ui/button";
import { CodeBlock } from "@/components/code/code-block";
import { cn } from "@/lib/utils";
import { useLearningStore } from "@/stores/useLearningStore";
import { CheckpointShell, type CheckpointFeedback } from "./checkpoint-shell";

export function FindBugCheckpointWidget({ checkpoint }: { checkpoint: FindBugCheckpoint }) {
  const markCheckpointCompleted = useLearningStore((s) => s.markCheckpointCompleted);
  const [selected, setSelected] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [showFix, setShowFix] = useState(false);
  const [feedback, setFeedback] = useState<CheckpointFeedback | null>(null);

  function submit() {
    if (selected === null) {
      setFeedback({ status: "info", message: "Pilih penyebab bug terlebih dahulu." });
      return;
    }
    const isCorrect = selected === checkpoint.correctOptionIndex;
    setFeedback({
      status: isCorrect ? "correct" : "incorrect",
      message: isCorrect
        ? "Benar! Kamu menemukan akar masalahnya."
        : "Belum tepat. Telusuri kembali bagian kode yang berpotensi error.",
    });
    if (isCorrect) {
      markCheckpointCompleted(checkpoint.id, true);
      setShowFix(true);
    }
  }

  function reset() {
    setSelected(null);
    setFeedback(null);
    setShowHint(false);
    setShowFix(false);
  }

  return (
    <CheckpointShell
      kindLabel="Cari Bug"
      title={checkpoint.title}
      prompt={checkpoint.prompt}
      feedback={feedback}
      explanation={checkpoint.explanation}
      footer={
        <>
          <Button type="button" size="sm" onClick={submit}>
            <Send className="h-3.5 w-3.5" aria-hidden="true" /> Periksa Jawaban
          </Button>
          <Button
            type="button"
            size="sm"
            variant="secondary"
            onClick={() => setShowHint((v) => !v)}
          >
            <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
            {showHint ? "Sembunyikan petunjuk" : "Petunjuk"}
          </Button>
          <Button type="button" size="sm" variant="ghost" onClick={reset}>
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Coba Lagi
          </Button>
        </>
      }
    >
      <CodeBlock code={checkpoint.buggyCode} title="Kode bermasalah" maxHeight={320} />

      {showHint ? (
        <p className="rounded-md border border-[#ECD9C4] bg-[#FDF7F0] px-3 py-2 text-xs text-[#7A4E1E]">
          <strong className="font-semibold">Petunjuk:</strong> {checkpoint.hint}
        </p>
      ) : null}

      <fieldset className="space-y-2">
        <legend className="mb-1 text-xs font-medium text-[#64748B]">
          Pilih penyebab kesalahan
        </legend>
        {checkpoint.options.map((option, index) => (
          <label
            key={index}
            className={cn(
              "flex cursor-pointer items-start gap-2.5 rounded-md border bg-white px-3 py-2 text-sm transition-colors",
              selected === index
                ? "border-[#315E8A] ring-1 ring-[#315E8A]"
                : "border-[#E5EAF0] hover:border-[#CBD5E1]"
            )}
          >
            <input
              type="radio"
              name={checkpoint.id}
              className="mt-0.5"
              checked={selected === index}
              onChange={() => setSelected(index)}
            />
            <span className="text-[#17212B]">{option}</span>
          </label>
        ))}
      </fieldset>

      {showFix ? (
        <div>
          <p className="mb-1.5 text-xs font-semibold text-[#34765B]">Perbaikan kode</p>
          <CodeBlock code={checkpoint.fixedCode} title="Kode diperbaiki" showLineNumbers={false} />
        </div>
      ) : null}
    </CheckpointShell>
  );
}
