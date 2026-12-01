"use client";

import { useMemo, useState } from "react";
import Editor from "@monaco-editor/react";
import { Check, CheckCircle2, Copy, Info, RotateCcw, Terminal, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { cn, normalizeOutputAnswer } from "@/lib/utils";

export interface CodePracticeSnippet {
  id: string;
  title: string;
  description: string;
  code: string;
  expectedOutput: string;
  walkthrough: string[];
}

interface JavaCodePracticeProps {
  snippets: CodePracticeSnippet[];
  title?: string;
}

export function JavaCodePractice({ snippets, title }: JavaCodePracticeProps) {
  const [activeId, setActiveId] = useState(snippets[0]?.id ?? "");
  const active = useMemo(
    () => snippets.find((s) => s.id === activeId) ?? snippets[0],
    [activeId, snippets]
  );

  const [code, setCode] = useState(snippets[0]?.code ?? "");
  const [prediction, setPrediction] = useState("");
  const [showOutput, setShowOutput] = useState(false);
  const [showWalkthrough, setShowWalkthrough] = useState(false);
  const [copied, setCopied] = useState(false);
  const [editorMounted, setEditorMounted] = useState(false);
  const [checkResult, setCheckResult] = useState<"correct" | "incorrect" | null>(null);

  function selectSnippet(snippet: CodePracticeSnippet) {
    setActiveId(snippet.id);
    setCode(snippet.code);
    setPrediction("");
    setShowOutput(false);
    setShowWalkthrough(false);
    setCheckResult(null);
  }

  function resetPractice() {
    setCode(active?.code ?? "");
    setPrediction("");
    setShowOutput(false);
    setShowWalkthrough(false);
    setCheckResult(null);
  }

  function checkPrediction() {
    if (!active) return;
    const expected = normalizeOutputAnswer(active.expectedOutput);
    const actual = normalizeOutputAnswer(prediction);
    const correct = actual.length > 0 && actual === expected;
    setCheckResult(correct ? "correct" : "incorrect");
    if (!correct) setShowOutput(true);
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  if (!active) return null;

  return (
    <section aria-label={title ?? "Praktik kode Java"} className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {snippets.map((snippet) => (
          <button
            key={snippet.id}
            type="button"
            onClick={() => selectSnippet(snippet)}
            aria-pressed={snippet.id === active.id}
            className={cn(
              "cursor-pointer rounded-md border px-3 py-1.5 text-xs font-medium transition-colors",
              snippet.id === active.id
                ? "border-[#2E5A6B] bg-[#E9EFE8] text-[#2E5A6B]"
                : "border-[#E6DDCA] bg-[#FFFCF4] text-[#6D6656] hover:border-[#CBBFA8] hover:text-[#24343C]"
            )}
          >
            {snippet.title}
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <div className="overflow-hidden rounded-lg border border-[#1F2A36]">
          <div className="flex items-center justify-between gap-3 border-b border-[#1F2A36] bg-[#17212B] px-3.5 py-2">
            <div className="flex items-center gap-2">
              <span className="flex gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#3A4A5A]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#3A4A5A]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#3A4A5A]" />
              </span>
              <span className="font-mono text-xs text-[#93A2B3]">{active.id}.java</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={resetPractice}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#2E3D4C] px-2 py-1 text-xs font-medium text-[#C7D2DE] hover:bg-[#1E2A36]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Reset
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#2E3D4C] px-2 py-1 text-xs font-medium text-[#C7D2DE] hover:bg-[#1E2A36]"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {copied ? "Tersalin" : "Salin"}
              </button>
            </div>
          </div>
          <div className="h-[22rem] bg-[#17212B]">
            <Editor
              height="100%"
              defaultLanguage="java"
              value={code}
              onChange={(value) => setCode(value ?? "")}
              onMount={() => setEditorMounted(true)}
              theme="vs-dark"
              options={{
                minimap: { enabled: false },
                fontSize: 13,
                fontFamily: "var(--font-jetbrains-mono), ui-monospace, monospace",
                lineNumbers: "on",
                scrollBeyondLastLine: false,
                automaticLayout: true,
                tabSize: 4,
                wordWrap: "on",
                padding: { top: 12, bottom: 12 },
                renderLineHighlight: "none",
                smoothScrolling: true,
              }}
              loading={
                <div className="flex h-full items-center justify-center bg-[#17212B] text-xs text-[#93A2B3]">
                  Memuat editor Java…
                </div>
              }
            />
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-lg border border-[#E6DDCA] bg-[#F4EEDF] p-4">
            <div className="flex items-start gap-2.5">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2E5A6B]" aria-hidden="true" />
              <p className="text-xs leading-relaxed text-[#4A5560]">
                PBOVERSE adalah aplikasi frontend-only, sehingga editor ini adalah{" "}
                <strong className="font-semibold text-[#24343C]">Code Practice</strong>, bukan
                runtime Java. Kode tidak dieksekusi di browser dan tidak ada hasil kompilasi
                palsu.
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-[#E6DDCA] bg-[#FFFCF4] p-4">
            <h3 className="text-sm font-semibold text-[#24343C]">{active.description}</h3>
            <label
              htmlFor="prediksi-output"
              className="mt-4 block text-xs font-medium text-[#6D6656]"
            >
              Prediksi output yang akan tercetak
            </label>
            <Textarea
              id="prediksi-output"
              value={prediction}
              onChange={(event) => setPrediction(event.target.value)}
              placeholder="Tulis prediksi output Anda di sini…"
              className="mt-1.5 min-h-[84px] font-mono text-xs"
            />
            <div className="mt-3 flex flex-wrap gap-2">
              <Button type="button" size="sm" onClick={checkPrediction}>
                <Check className="h-3.5 w-3.5" aria-hidden="true" /> Periksa prediksi
              </Button>
              <Button
                type="button"
                size="sm"
                variant="secondary"
                onClick={() => setShowOutput((v) => !v)}
              >
                <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                {showOutput ? "Sembunyikan output" : "Lihat output diharapkan"}
              </Button>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={() => setShowWalkthrough((v) => !v)}
              >
                {showWalkthrough ? "Sembunyikan pembahasan" : "Baca pembahasan"}
              </Button>
            </div>

            {checkResult ? (
              <p
                role="status"
                className={cn(
                  "mt-3 flex items-start gap-2 rounded-md border px-3 py-2 text-xs leading-relaxed",
                  checkResult === "correct"
                    ? "border-[#CBE3D8] bg-[#EFF8F4] text-[#1F4A38]"
                    : "border-[#EED2D2] bg-[#FDF3F3] text-[#7A2E2E]"
                )}
              >
                {checkResult === "correct" ? (
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                ) : (
                  <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                )}
                <span>
                  {checkResult === "correct"
                    ? "Prediksi output Anda sesuai dengan output yang diharapkan."
                    : "Prediksi belum tepat. Bandingkan dengan output diharapkan, lalu coba lagi."}
                </span>
              </p>
            ) : null}

            {showOutput ? (
              <div className="mt-3 rounded-md border border-[#1F2A36] bg-[#17212B] p-3">
                <p className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#93A2B3]">
                  <Terminal className="h-3 w-3" aria-hidden="true" /> Output diharapkan
                </p>
                <pre className="whitespace-pre-wrap font-mono text-xs text-[#9CC7A8]">
                  {active.expectedOutput}
                </pre>
              </div>
            ) : null}

            {showWalkthrough ? (
              <ol className="mt-3 space-y-2">
                {active.walkthrough.map((step, index) => (
                  <li key={index} className="flex gap-2 text-xs leading-relaxed text-[#4A5560]">
                    <Badge variant="secondary" className="mt-0.5 shrink-0">
                      {index + 1}
                    </Badge>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            ) : null}
          </div>

          {!editorMounted ? (
            <p className="text-xs text-[#9A9280]">Menyiapkan Monaco Editor…</p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
