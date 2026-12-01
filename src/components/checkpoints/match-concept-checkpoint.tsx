"use client";

import { useMemo, useState } from "react";
import { RotateCcw, Send, Shuffle } from "lucide-react";
import type { MatchConceptCheckpoint } from "@/types/curriculum";
import { Button } from "@/components/ui/button";
import { useLearningStore } from "@/stores/useLearningStore";
import { CheckpointShell, type CheckpointFeedback } from "./checkpoint-shell";

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function MatchConceptCheckpointWidget({
  checkpoint,
}: {
  checkpoint: MatchConceptCheckpoint;
}) {
  const markCheckpointCompleted = useLearningStore((s) => s.markCheckpointCompleted);
  const [values, setValues] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<CheckpointFeedback | null>(null);
  const [seed, setSeed] = useState(0);

  const rightOptions = useMemo(
    () => shuffle(checkpoint.pairs.map((p) => p.right)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [checkpoint.id, seed]
  );

  function submit() {
    const answeredAll = checkpoint.pairs.every((p) => (values[p.id] ?? "").length > 0);
    if (!answeredAll) {
      setFeedback({ status: "info", message: "Pasangkan seluruh istilah terlebih dahulu." });
      return;
    }
    const allCorrect = checkpoint.pairs.every((p) => values[p.id] === p.right);
    setFeedback({
      status: allCorrect ? "correct" : "incorrect",
      message: allCorrect
        ? "Semua pasangan tepat!"
        : "Ada pasangan yang belum sesuai. Bandingkan kembali.",
    });
    if (allCorrect) markCheckpointCompleted(checkpoint.id, true);
  }

  function reset() {
    setValues({});
    setFeedback(null);
    setSeed((s) => s + 1);
  }

  return (
    <CheckpointShell
      kindLabel="Cocokkan Konsep"
      title={checkpoint.title}
      prompt={checkpoint.prompt}
      feedback={feedback}
      explanation={checkpoint.explanation}
      footer={
        <>
          <Button type="button" size="sm" onClick={submit}>
            <Send className="h-3.5 w-3.5" aria-hidden="true" /> Periksa Jawaban
          </Button>
          <Button type="button" size="sm" variant="secondary" onClick={() => setSeed((s) => s + 1)}>
            <Shuffle className="h-3.5 w-3.5" aria-hidden="true" /> Acak Pilihan
          </Button>
          <Button type="button" size="sm" variant="ghost" onClick={reset}>
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Coba Lagi
          </Button>
        </>
      }
    >
      <ul className="space-y-2.5">
        {checkpoint.pairs.map((pair) => (
          <li
            key={pair.id}
            className="grid items-center gap-2 rounded-md border border-[#E5EAF0] bg-white p-3 sm:grid-cols-[1fr_1fr]"
          >
            <span className="text-sm font-medium text-[#17212B]">{pair.left}</span>
            <label className="sr-only" htmlFor={`${checkpoint.id}-${pair.id}`}>
              Pasangan untuk {pair.left}
            </label>
            <select
              id={`${checkpoint.id}-${pair.id}`}
              value={values[pair.id] ?? ""}
              onChange={(event) =>
                setValues((prev) => ({ ...prev, [pair.id]: event.target.value }))
              }
              className="w-full rounded-md border border-[#E5EAF0] bg-white px-3 py-2 text-sm text-[#17212B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315E8A]"
            >
              <option value="">— Pilih definisi —</option>
              {rightOptions.map((right) => (
                <option key={right} value={right}>
                  {right}
                </option>
              ))}
            </select>
          </li>
        ))}
      </ul>
    </CheckpointShell>
  );
}
