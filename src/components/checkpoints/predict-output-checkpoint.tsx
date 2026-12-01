"use client";

import { useState } from "react";
import { Check, RotateCcw, Send } from "lucide-react";
import type { PredictOutputCheckpoint } from "@/types/curriculum";
import { Button } from "@/components/ui/button";
import { CodeBlock } from "@/components/code/code-block";
import { cn } from "@/lib/utils";
import { normalizeOutputAnswer } from "@/lib/utils";
import { useLearningStore } from "@/stores/useLearningStore";
import { CheckpointShell, type CheckpointFeedback } from "./checkpoint-shell";

export function PredictOutputCheckpointWidget({
  checkpoint,
}: {
  checkpoint: PredictOutputCheckpoint;
}) {
  const markCheckpointCompleted = useLearningStore((s) => s.markCheckpointCompleted);
  const [selected, setSelected] = useState<number | null>(null);
  const [text, setText] = useState("");
  const [feedback, setFeedback] = useState<CheckpointFeedback | null>(null);

  const usingOptions = Boolean(checkpoint.options && checkpoint.options.length > 0);

  function submit() {
    if (usingOptions) {
      if (selected === null) {
        setFeedback({ status: "info", message: "Pilih salah satu jawaban terlebih dahulu." });
        return;
      }
      const expected = checkpoint.options!.indexOf(checkpoint.expectedOutput);
      const isCorrect =
        expected >= 0
          ? selected === expected
          : normalizeOutputAnswer(checkpoint.options![selected]) ===
            normalizeOutputAnswer(checkpoint.expectedOutput);
      setFeedback({
        status: isCorrect ? "correct" : "incorrect",
        message: isCorrect
          ? "Tepat! Output kamu sesuai."
          : "Belum tepat. Bandingkan dengan output diharapkan.",
      });
      if (isCorrect) markCheckpointCompleted(checkpoint.id, true);
      return;
    }

    const accepted = (checkpoint.acceptedOutputs ?? [checkpoint.expectedOutput]).map(
      normalizeOutputAnswer
    );
    const isCorrect = accepted.includes(normalizeOutputAnswer(text));
    setFeedback({
      status: isCorrect ? "correct" : "incorrect",
      message: isCorrect
        ? "Tepat! Output kamu sesuai."
        : "Belum tepat. Periksa kembali telusur eksekusinya.",
    });
    if (isCorrect) markCheckpointCompleted(checkpoint.id, true);
  }

  function reset() {
    setSelected(null);
    setText("");
    setFeedback(null);
  }

  return (
    <CheckpointShell
      kindLabel="Tebak Output"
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
      <CodeBlock code={checkpoint.code} title="Kode Java" maxHeight={340} />

      {usingOptions ? (
        <fieldset className="space-y-2">
          <legend className="sr-only">Pilih output</legend>
          {checkpoint.options!.map((option, index) => (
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
                className="mt-1"
                checked={selected === index}
                onChange={() => setSelected(index)}
              />
              <span className="whitespace-pre-wrap font-mono text-xs text-[#17212B]">
                {option}
              </span>
            </label>
          ))}
        </fieldset>
      ) : (
        <div>
          <label htmlFor={`${checkpoint.id}-answer`} className="text-xs font-medium text-[#64748B]">
            Tulis output eksak
          </label>
          <textarea
            id={`${checkpoint.id}-answer`}
            value={text}
            onChange={(event) => setText(event.target.value)}
            rows={3}
            placeholder="Contoh: 3:2:Sesuai"
            className="mt-1.5 w-full rounded-md border border-[#E5EAF0] bg-white px-3 py-2 font-mono text-xs text-[#17212B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315E8A]"
          />
        </div>
      )}

      {feedback?.status === "correct" ? (
        <p className="flex items-center gap-1.5 text-xs text-[#34765B]">
          <Check className="h-3.5 w-3.5" aria-hidden="true" /> Checkpoint selesai.
        </p>
      ) : null}
    </CheckpointShell>
  );
}
