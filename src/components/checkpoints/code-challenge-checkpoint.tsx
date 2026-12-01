"use client";

import { useState } from "react";
import { Eye, Lightbulb, RotateCcw } from "lucide-react";
import type { CodeChallengeCheckpoint } from "@/types/curriculum";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { CodeBlock } from "@/components/code/code-block";
import { useLearningStore } from "@/stores/useLearningStore";
import { CheckpointShell, type CheckpointFeedback } from "./checkpoint-shell";

export function CodeChallengeCheckpointWidget({
  checkpoint,
}: {
  checkpoint: CodeChallengeCheckpoint;
}) {
  const markCheckpointCompleted = useLearningStore((s) => s.markCheckpointCompleted);
  const [code, setCode] = useState(checkpoint.starterCode);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [feedback, setFeedback] = useState<CheckpointFeedback | null>(null);

  function revealSolution() {
    setShowSolution(true);
    setFeedback({
      status: "info",
      message: "Bandingkan solusi Anda dengan solusi acuan dan rubrik penilaian di bawah.",
    });
  }

  function markDone() {
    markCheckpointCompleted(checkpoint.id, true);
    setFeedback({ status: "correct", message: "Tantangan kode ditandai selesai. Kerja bagus!" });
  }

  return (
    <CheckpointShell
      kindLabel="Tantangan Kode"
      title={checkpoint.title}
      prompt={checkpoint.prompt}
      feedback={feedback}
      footer={
        <>
          <Button type="button" size="sm" variant="secondary" onClick={() => setShowHint((v) => !v)}>
            <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
            {showHint ? "Sembunyikan petunjuk" : "Petunjuk"}
          </Button>
          <Button type="button" size="sm" variant="secondary" onClick={revealSolution}>
            <Eye className="h-3.5 w-3.5" aria-hidden="true" /> Lihat solusi & rubrik
          </Button>
          <Button type="button" size="sm" onClick={markDone}>
            Tandai selesai
          </Button>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={() => {
              setCode(checkpoint.starterCode);
              setShowSolution(false);
              setFeedback(null);
            }}
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Reset
          </Button>
        </>
      }
    >
      {showHint ? (
        <p className="rounded-md border border-[#ECD9C4] bg-[#FDF7F0] px-3 py-2 text-xs text-[#7A4E1E]">
          <strong className="font-semibold">Petunjuk:</strong> {checkpoint.hint}
        </p>
      ) : null}

      <div>
        <label htmlFor={`${checkpoint.id}-code`} className="text-xs font-medium text-[#6D6656]">
          Tulis solusi Java Anda (mode latihan — tidak dieksekusi)
        </label>
        <Textarea
          id={`${checkpoint.id}-code`}
          value={code}
          onChange={(event) => setCode(event.target.value)}
          rows={10}
          spellCheck={false}
          className="mt-1.5 min-h-[220px] font-mono text-xs"
        />
      </div>

      {showSolution ? (
        <div className="space-y-3">
          <CodeBlock code={checkpoint.modelSolution} title="Solusi acuan" />
          <div className="rounded-md border border-[#1F2A36] bg-[#17212B] p-3">
            <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#93A2B3]">
              Output diharapkan
            </p>
            <pre className="whitespace-pre-wrap font-mono text-xs text-[#9CC7A8]">
              {checkpoint.expectedOutput}
            </pre>
          </div>
          <div className="rounded-md border border-[#E6DDCA] bg-[#FFFCF4] p-3">
            <p className="mb-2 text-xs font-semibold text-[#24343C]">Rubrik penilaian mandiri</p>
            <ul className="space-y-1.5">
              {checkpoint.rubric.map((item, index) => (
                <li key={index} className="flex gap-2 text-xs text-[#4A5560]">
                  <span aria-hidden="true">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </CheckpointShell>
  );
}
