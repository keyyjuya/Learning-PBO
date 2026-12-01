"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  ClipboardList,
  Clock,
  FileText,
  FlaskConical,
  Info,
  ListChecks,
  MessageCircleQuestion,
  Target,
} from "lucide-react";
import type { ChapterData } from "@/types/curriculum";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Select } from "@/components/ui/select";
import { CodeBlock } from "@/components/code/code-block";
import { ConceptDiagram } from "@/components/chapter/concept-diagram";
import { CheckpointRouter } from "@/components/checkpoints/checkpoint-router";
import { useLearningStore } from "@/stores/useLearningStore";
import { revealStagger } from "@/lib/motion/anime-helpers";
import { cn } from "@/lib/utils";

function SourceBadge({ type }: { type: "source-based" | "supplementary" }) {
  return type === "source-based" ? (
    <Badge variant="success">Berbasis sumber</Badge>
  ) : (
    <Badge variant="warm">Tambahan</Badge>
  );
}

export function ChapterReader({
  chapter,
  chapters,
  prev,
  next,
}: {
  chapter: ChapterData;
  chapters: ChapterData[];
  prev: ChapterData | null;
  next: ChapterData | null;
}) {
  const router = useRouter();
  const contentRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const completedChapters = useLearningStore((s) => s.completedChapters);
  const completedCheckpoints = useLearningStore((s) => s.completedCheckpoints);
  const bookmarkedChapters = useLearningStore((s) => s.bookmarkedChapters);
  const toggleChapterCompleted = useLearningStore((s) => s.toggleChapterCompleted);
  const toggleBookmarkChapter = useLearningStore((s) => s.toggleBookmarkChapter);
  const setLastVisitedChapter = useLearningStore((s) => s.setLastVisitedChapter);

  const isCompleted = completedChapters.includes(chapter.id);
  const isBookmarked = bookmarkedChapters.includes(chapter.id);
  const passedCheckpoints = chapter.checkpoints.filter((c) => completedCheckpoints[c.id]).length;
  const checkpointProgress =
    chapter.checkpoints.length > 0
      ? Math.round((passedCheckpoints / chapter.checkpoints.length) * 100)
      : 0;

  useEffect(() => {
    setLastVisitedChapter(chapter.slug);
  }, [chapter.slug, setLastVisitedChapter]);

  useEffect(() => {
    if (contentRef.current) {
      revealStagger(contentRef.current.querySelectorAll("[data-reveal]"), 30);
    }
  }, [chapter.id]);

  useEffect(() => {
    const ids = [...chapter.sections.map((section) => section.id), "checkpoint", "ringkasan"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-96px 0px -62% 0px", threshold: 0 }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [chapter.id, chapter.sections]);

  function tocClass(id: string, emphasis = false) {
    const active = activeSection === id;
    return cn(
      "block rounded-md px-2 py-1.5 text-xs leading-snug transition-colors",
      active
        ? "bg-[#F1F6FA] font-medium text-[#315E8A]"
        : emphasis
          ? "font-medium text-[#315E8A] hover:bg-[#F1F6FA]"
          : "text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#315E8A]"
    );
  }

  const tocLinks = (
    <>
      {chapter.sections.map((section) => (
        <a key={section.id} href={`#${section.id}`} className={tocClass(section.id)}>
          {section.title}
        </a>
      ))}
      <a href="#checkpoint" className={tocClass("checkpoint", true)}>
        Checkpoint Interaktif
      </a>
      <a href="#ringkasan" className={tocClass("ringkasan")}>
        Ringkasan Bab
      </a>
    </>
  );

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:py-12">
      <div className="grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)_220px]">
        {/* Left: Table of contents (collapsible on mobile, sticky on desktop) */}
        <aside className="order-1 lg:order-1">
          <details className="rounded-lg border border-[#E5EAF0] bg-white p-4 lg:hidden">
            <summary className="cursor-pointer list-none text-xs font-semibold uppercase tracking-wide text-[#64748B]">
              Daftar Isi Bab
            </summary>
            <nav aria-label="Daftar isi bab (seluler)" className="mt-3 space-y-1.5">
              {tocLinks}
            </nav>
          </details>
          <nav
            aria-label="Daftar isi bab"
            className="hidden space-y-1.5 rounded-lg border border-[#E5EAF0] bg-white p-4 lg:sticky lg:top-20 lg:block"
          >
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#64748B]">
              Daftar Isi
            </p>
            {tocLinks}
          </nav>
        </aside>

        {/* Center: content */}
        <article ref={contentRef} className="order-1 min-w-0 lg:order-2">
          <div
            data-reveal
            className="mb-6 flex flex-col gap-2 rounded-xl border border-[#E5EAF0] bg-white p-3 sm:flex-row sm:items-end sm:justify-between"
          >
            <Select
              id="pindah-bab"
              label="Pindah bab"
              hideLabel
              value={chapter.slug}
              onChange={(slug) => router.push(`/materi/${slug}`)}
              options={chapters.map((item) => ({
                value: item.slug,
                label: `Bab ${String(item.number).padStart(2, "0")} — ${item.title}`,
              }))}
              className="sm:w-[340px]"
            />
            <div className="flex flex-wrap gap-2">
              <Button asChild size="sm" variant="secondary">
                <Link href={`/latihan/${chapter.slug}`}>
                  <ClipboardList className="h-3.5 w-3.5" aria-hidden="true" /> Latihan bab ini
                </Link>
              </Button>
              <Button asChild size="sm" variant="ghost">
                <Link href="/materi">
                  <ListChecks className="h-3.5 w-3.5" aria-hidden="true" /> Semua materi
                </Link>
              </Button>
            </div>
          </div>

          <header data-reveal className="border-b border-[#E5EAF0] pb-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="default">Bab {String(chapter.number).padStart(2, "0")}</Badge>
              <Badge variant="secondary">
                <Clock className="h-3 w-3" aria-hidden="true" /> ±{chapter.estimatedMinutes} menit
              </Badge>
              {isCompleted ? (
                <Badge variant="success">
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" /> Selesai
                </Badge>
              ) : null}
            </div>
            <h1 className="mt-4 text-[1.75rem] font-semibold leading-tight tracking-tight text-[#17212B] sm:text-[2rem]">
              {chapter.title}
            </h1>
            <p className="mt-2 text-base text-[#64748B]">{chapter.subtitle}</p>
            <p className="mt-3 flex items-center gap-1.5 text-xs text-[#94A3B8]">
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              Sumber: {chapter.sourceFile} ({chapter.sourcePagesCount} hal.)
            </p>
          </header>

          <div className="editorial-prose mt-6">
            <p>{chapter.introduction}</p>
          </div>

          {/* Learning objectives */}
          <section data-reveal className="mt-8 rounded-lg border border-[#D7E2EE] bg-[#F1F6FA] p-4 sm:p-5">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-[#17212B]">
              <Target className="h-4 w-4 text-[#315E8A]" aria-hidden="true" /> Tujuan Pembelajaran
            </h2>
            <ul className="mt-3 space-y-2">
              {chapter.learningObjectives.map((objective, index) => (
                <li key={index} className="flex gap-2.5 text-sm leading-relaxed text-[#334155]">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white text-[10px] font-semibold text-[#315E8A]">
                    {index + 1}
                  </span>
                  <span>{objective}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Concept overview */}
          <section data-reveal className="mt-8">
            <h2 className="text-lg font-semibold text-[#17212B]">Gambaran Konsep</h2>
            <div className="editorial-prose mt-3">
              <p>{chapter.conceptOverview}</p>
            </div>
          </section>

          {/* Concept diagram */}
          <div data-reveal className="mt-8">
            <ConceptDiagram diagram={chapter.diagram} />
          </div>

          {/* Sections */}
          <div className="mt-10 space-y-9">
            {chapter.sections.map((section) => (
              <section key={section.id} id={section.id} data-reveal className="scroll-mt-20">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-lg font-semibold text-[#17212B] sm:text-xl">
                    {section.title}
                  </h2>
                  <SourceBadge type={section.sourceType} />
                  {section.sourcePage ? (
                    <span className="text-xs text-[#94A3B8]">{section.sourcePage}</span>
                  ) : null}
                </div>

                <div className="editorial-prose mt-3">
                  {section.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}

                  {section.bulletPoints ? (
                    <ul className="list-disc">
                      {section.bulletPoints.map((point, index) => (
                        <li key={index}>{point}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>

                {section.table ? (
                  <div className="mt-4 overflow-x-auto rounded-lg border border-[#E5EAF0]">
                    <table className="w-full min-w-[420px] border-collapse text-sm">
                      <thead>
                        <tr className="bg-[#F8FAFC] text-left">
                          {section.table.headers.map((header) => (
                            <th
                              key={header}
                              className="border-b border-[#E5EAF0] px-3.5 py-2.5 font-semibold text-[#17212B]"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row, rowIndex) => (
                          <tr key={rowIndex} className="border-b border-[#EEF2F6] last:border-0">
                            {row.map((cell, cellIndex) => (
                              <td
                                key={cellIndex}
                                className="px-3.5 py-2.5 align-top text-[#475569]"
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : null}

                {section.note ? (
                  <p className="mt-4 flex items-start gap-2 rounded-md border border-[#ECD9C4] bg-[#FDF7F0] px-3.5 py-2.5 text-xs leading-relaxed text-[#7A4E1E]">
                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{section.note}</span>
                  </p>
                ) : null}
              </section>
            ))}
          </div>

          {/* Code examples */}
          <section data-reveal className="mt-12">
            <h2 className="text-lg font-semibold text-[#17212B] sm:text-xl">Contoh Kode Java</h2>
            <div className="mt-4 space-y-6">
              {chapter.codeExamples.map((example) => (
                <div key={example.id} className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-semibold text-[#17212B]">{example.title}</h3>
                    <SourceBadge type={example.sourceType} />
                    {example.sourcePage ? (
                      <span className="text-xs text-[#94A3B8]">{example.sourcePage}</span>
                    ) : null}
                  </div>
                  <p className="text-sm text-[#475569]">{example.description}</p>
                  <CodeBlock code={example.code} title={`${example.title} — Java`} maxHeight={420} />

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-md border border-[#1F2A36] bg-[#17212B] p-3">
                      <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#93A2B3]">
                        Output diharapkan
                      </p>
                      <pre className="whitespace-pre-wrap font-mono text-xs text-[#9CC7A8]">
                        {example.expectedOutput}
                      </pre>
                    </div>
                    <div className="rounded-md border border-[#E5EAF0] bg-[#F8FAFC] p-3">
                      <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-[#64748B]">
                        Telusur kode
                      </p>
                      <ol className="space-y-1.5">
                        {example.walkthrough.map((step, index) => (
                          <li
                            key={index}
                            className="flex gap-2 text-xs leading-relaxed text-[#475569]"
                          >
                            <span className="font-semibold text-[#315E8A]">{index + 1}.</span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Terminology */}
          <section data-reveal className="mt-12">
            <h2 className="text-lg font-semibold text-[#17212B] sm:text-xl">Istilah Penting</h2>
            <dl className="mt-4 divide-y divide-[#EEF2F6] rounded-lg border border-[#E5EAF0]">
              {chapter.terminology.map((item) => (
                <div key={item.term} className="p-4">
                  <dt className="text-sm font-semibold text-[#17212B]">{item.term}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-[#475569]">
                    {item.definition}
                    {item.sourcePage ? (
                      <span className="ml-1 text-xs text-[#94A3B8]">({item.sourcePage})</span>
                    ) : null}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Common mistakes */}
          <section data-reveal className="mt-12">
            <h2 className="text-lg font-semibold text-[#17212B] sm:text-xl">Kesalahan Umum</h2>
            <div className="mt-4 space-y-4">
              {chapter.commonMistakes.map((mistake, index) => (
                <div
                  key={index}
                  className="rounded-lg border border-[#EED2D2] bg-[#FDF3F3] p-4"
                >
                  <h3 className="text-sm font-semibold text-[#7A2E2E]">{mistake.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                    {mistake.description}
                  </p>
                  {mistake.wrongCode ? (
                    <div className="mt-3">
                      <CodeBlock code={mistake.wrongCode} title="Salah" showLineNumbers={false} />
                    </div>
                  ) : null}
                  {mistake.fixedCode ? (
                    <div className="mt-2">
                      <CodeBlock code={mistake.fixedCode} title="Benar" showLineNumbers={false} />
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </section>

          {/* Checkpoints */}
          <section id="checkpoint" data-reveal className="mt-12 scroll-mt-20">
            <div className="flex items-center gap-2">
              <ListChecks className="h-5 w-5 text-[#315E8A]" aria-hidden="true" />
              <h2 className="text-lg font-semibold text-[#17212B] sm:text-xl">
                Checkpoint Interaktif
              </h2>
            </div>
            <p className="mt-2 text-sm text-[#64748B]">
              Uji pemahaman Anda di sela materi. Setiap checkpoint memiliki pembahasan lengkap.
            </p>
            <div className="mt-4 space-y-4">
              {chapter.checkpoints.map((checkpoint) => (
                <CheckpointRouter key={checkpoint.id} checkpoint={checkpoint} />
              ))}
            </div>
          </section>

          {/* Summary */}
          <section id="ringkasan" data-reveal className="mt-12 scroll-mt-20">
            <h2 className="text-lg font-semibold text-[#17212B] sm:text-xl">Ringkasan Bab</h2>
            <ul className="mt-4 space-y-2.5">
              {chapter.summary.map((point, index) => (
                <li key={index} className="flex gap-2.5 text-sm leading-relaxed text-[#334155]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#34765B]" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Discussion questions */}
          <section data-reveal className="mt-12">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-[#17212B] sm:text-xl">
              <MessageCircleQuestion className="h-5 w-5 text-[#4F827D]" aria-hidden="true" />
              Pertanyaan Diskusi
            </h2>
            <ul className="mt-4 space-y-2 rounded-lg border border-[#E5EAF0] bg-[#F8FAFC] p-4">
              {chapter.discussionQuestions.map((question, index) => (
                <li key={index} className="flex gap-2.5 text-sm leading-relaxed text-[#334155]">
                  <span className="font-semibold text-[#4F827D]">{index + 1}.</span>
                  <span>{question}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Lab experiments */}
          <section data-reveal className="mt-12">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-[#17212B] sm:text-xl">
              <FlaskConical className="h-5 w-5 text-[#A66A2C]" aria-hidden="true" />
              Eksperimen Praktikum
            </h2>
            <div className="mt-4 space-y-4">
              {chapter.labExperiments.map((lab, index) => (
                <div key={index} className="rounded-lg border border-[#E5EAF0] bg-white p-4">
                  <h3 className="text-sm font-semibold text-[#17212B]">{lab.title}</h3>
                  <ol className="mt-2 space-y-1.5">
                    {lab.instructions.map((instruction, stepIndex) => (
                      <li
                        key={stepIndex}
                        className="flex gap-2 text-sm leading-relaxed text-[#475569]"
                      >
                        <span className="font-semibold text-[#A66A2C]">{stepIndex + 1}.</span>
                        <span>{instruction}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </section>

          {/* Source references */}
          <section data-reveal className="mt-12">
            <h2 className="text-sm font-semibold text-[#17212B]">Referensi Sumber</h2>
            <ul className="mt-2 space-y-1">
              {chapter.sourceReferences.map((reference, index) => (
                <li key={index} className="text-xs text-[#64748B]">
                  • {reference}
                </li>
              ))}
            </ul>
          </section>

          {/* Prev / Next */}
          <nav
            aria-label="Navigasi antar bab"
            className="mt-12 flex flex-col gap-3 border-t border-[#E5EAF0] pt-6 sm:flex-row sm:justify-between"
          >
            {prev ? (
              <Button asChild variant="secondary" className="justify-start">
                <Link href={`/materi/${prev.slug}`}>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span className="flex flex-col items-start">
                    <span className="text-[11px] text-[#64748B]">Sebelumnya</span>
                    <span>{prev.title}</span>
                  </span>
                </Link>
              </Button>
            ) : (
              <span />
            )}
            {next ? (
              <Button asChild variant="secondary" className="justify-end sm:ml-auto">
                <Link href={`/materi/${next.slug}`}>
                  <span className="flex flex-col items-end">
                    <span className="text-[11px] text-[#64748B]">Selanjutnya</span>
                    <span>{next.title}</span>
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            ) : (
              <span />
            )}
          </nav>
        </article>

        {/* Right: progress panel */}
        <aside className="order-3">
          <div className="lg:sticky lg:top-20 space-y-4">
            <div className="rounded-lg border border-[#E5EAF0] bg-white p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
                Progres Bab
              </p>
              <div className="mt-3 flex items-center justify-between text-sm">
                <span className="text-[#17212B]">
                  {passedCheckpoints}/{chapter.checkpoints.length} checkpoint
                </span>
                <span className="font-medium text-[#315E8A]">{checkpointProgress}%</span>
              </div>
              <Progress value={checkpointProgress} className="mt-2" />
              <div className="mt-4 flex flex-col gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant={isCompleted ? "secondary" : "default"}
                  onClick={() => toggleChapterCompleted(chapter.id)}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {isCompleted ? "Batalkan selesai" : "Tandai bab selesai"}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={() => toggleBookmarkChapter(chapter.id)}
                >
                  {isBookmarked ? (
                    <>
                      <BookmarkCheck className="h-3.5 w-3.5 text-[#315E8A]" aria-hidden="true" />
                      Tersimpan
                    </>
                  ) : (
                    <>
                      <Bookmark className="h-3.5 w-3.5" aria-hidden="true" /> Simpan bab
                    </>
                  )}
                </Button>
                <Button asChild size="sm" variant="secondary">
                  <Link href={`/latihan/${chapter.slug}`}>
                    <ClipboardList className="h-3.5 w-3.5" aria-hidden="true" /> Latihan bab ini
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
