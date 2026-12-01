"use client";

import { useState } from "react";
import { RotateCcw, Send } from "lucide-react";
import type { CompleteCodeCheckpoint } from "@/types/curriculum";
import { Button } from "@/components/ui/button";
import { CodeBlock } from "@/components/code/code-block";
import { Input } from "@/components/ui/input";
import { useLearningStore } from "@/stores/useLearningStore";
import { CheckpointShell, type CheckpointFeedback } from "./checkpoint-shell";

export function CompleteCodeCheckpointWidget({
  checkpoint,
}: {
  checkpoint: CompleteCodeCheckpoint;
}) {
  const markCheckpointCompleted = useLearningStore((s) => s.markCheckpointCompleted);
  const [values, setValues] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<CheckpointFeedback | null>(null);

  function submit() {
    const allCorrect = checkpoint.blanks.every((blank) => {
      const userVal = (values[blank.id] ?? "").trim().toLowerCase();
      return blank.acceptedAnswers.some((acc) => acc.trim().toLowerCase() === userVal);
    });
    setFeedback({
      status: allCorrect ? "correct" : "incorrect",
      message: allCorrect
        ? "Semua bagian terisi dengan benar!"
        : "Masih ada bagian yang belum tepat. Periksa tiap rumpang.",
    });
    if (allCorrect) markCheckpointCompleted(checkpoint.id, true);
  }

  function reset() {
    setValues({});
    setFeedback(null);
  }

  return (
    <CheckpointShell
      kindLabel="Lengkapi Kode"
      title={checkpoint.title}
      prompt={checkpoint.prompt}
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
      <CodeBlock code={checkpoint.codeTemplate} title="Lengkapi bagian [n]" maxHeight={340} />

      <div className="grid gap-3 sm:grid-cols-2">
        {checkpoint.blanks.map((blank) => (
          <div key={blank.id}>
            <label
              htmlFor={`${checkpoint.id}-${blank.id}`}
              className="text-xs font-medium text-[#64748B]"
            >
              {blank.label}
            </label>
            <Input
              id={`${checkpoint.id}-${blank.id}`}
              value={values[blank.id] ?? ""}
              onChange={(event) =>
                setValues((prev) => ({ ...prev, [blank.id]: event.target.value }))
              }
              placeholder={blank.placeholder ?? "Ketik jawaban…"}
              className="mt-1.5 font-mono text-xs"
              autoComplete="off"
            />
          </div>
        ))}
      </div>
    </CheckpointShell>
  );
}
