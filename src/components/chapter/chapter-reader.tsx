"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Clock,
  FileText,
  FlaskConical,
  Info,
  ListChecks,
  MessageCircleQuestion,
  SquareCode,
  Target,
  Terminal,
  type LucideIcon,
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

function SectionHeading({
  icon: Icon,
  title,
  note,
}: {
  icon: LucideIcon;
  title: string;
  note?: string;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <h2 className="flex items-center gap-2 text-lg font-semibold tracking-tight text-[#24343C] sm:text-xl">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#E9EFE8] text-[#2E5A6B]">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
        {title}
      </h2>
      {note ? (
        <span className="rounded-full border border-[#E6DDCA] bg-[#FFFCF4] px-2.5 py-0.5 text-[11px] text-[#6D6656]">
          {note}
        </span>
      ) : null}
    </div>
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
    const ids = [
      ...chapter.sections.map((section) => section.id),
      "lab-kode",
      "checkpoint",
      "ringkasan",
    ];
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
      "block rounded-md px-2.5 py-1.5 text-xs leading-snug transition-colors",
      active
        ? "bg-[#E9EFE8] font-medium text-[#2E5A6B]"
        : emphasis
          ? "font-medium text-[#2E5A6B] hover:bg-[#E9EFE8]"
          : "text-[#6D6656] hover:bg-[#F4EEDF] hover:text-[#2E5A6B]"
    );
  }

  const tocLinks = (
    <>
      {chapter.sections.map((section) => (
        <a key={section.id} href={`#${section.id}`} className={tocClass(section.id)}>
          {section.title}
        </a>
      ))}
      <a href="#lab-kode" className={tocClass("lab-kode", true)}>
        Lab kode
      </a>
      <a href="#checkpoint" className={tocClass("checkpoint", true)}>
        Latihan soal
      </a>
      <a href="#ringkasan" className={tocClass("ringkasan")}>
        Ringkasan
      </a>
    </>
  );

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 lg:py-10">
      <div className="grid gap-8 lg:grid-cols-[210px_minmax(0,1fr)_210px]">
        {/* Table of contents */}
        <aside className="order-1">
          <details className="board-card p-4 lg:hidden">
            <summary className="cursor-pointer list-none text-xs font-semibold uppercase tracking-wide text-[#6D6656]">
              Daftar isi bab
            </summary>
            <nav aria-label="Daftar isi bab (seluler)" className="mt-3 space-y-1">
              {tocLinks}
            </nav>
          </details>
          <nav
            aria-label="Daftar isi bab"
            className="board-card hidden space-y-1 p-3.5 lg:sticky lg:top-20 lg:block"
          >
            <p className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9A9280]">
              Isi bab
            </p>
            {tocLinks}
          </nav>
        </aside>

        {/* Content */}
        <article ref={contentRef} className="order-1 min-w-0 lg:order-2">
          <div
            data-reveal
            className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"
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
              className="sm:w-[320px]"
            />
            <div className="flex flex-wrap gap-2">
              <Button asChild size="sm" variant="secondary">
                <Link href={`/latihan/${chapter.slug}`}>
                  <ClipboardList className="h-3.5 w-3.5" aria-hidden="true" /> Latihan bab
                </Link>
              </Button>
              <Button asChild size="sm" variant="ghost">
                <Link href="/materi">
                  <ListChecks className="h-3.5 w-3.5" aria-hidden="true" /> Semua materi
                </Link>
              </Button>
            </div>
          </div>

          {/* Chapter header */}
          <header data-reveal className="board-card relative overflow-hidden p-5 sm:p-6">
            <div
              className="pointer-events-none absolute right-0 top-0 h-28 w-28 grid-pattern opacity-40"
              aria-hidden="true"
            />
            <div className="relative flex flex-wrap items-center gap-2">
              <Badge variant="default">Bab {String(chapter.number).padStart(2, "0")}</Badge>
              <Badge variant="secondary">
                <Clock className="h-3 w-3" aria-hidden="true" /> ±{chapter.estimatedMinutes} menit
              </Badge>
              <Badge variant="accent">
                <ListChecks className="h-3 w-3" aria-hidden="true" /> {chapter.checkpoints.length}{" "}
                latihan
              </Badge>
              {isCompleted ? (
                <Badge variant="success">
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" /> Selesai
                </Badge>
              ) : null}
            </div>
            <h1 className="relative mt-3 text-[1.7rem] font-semibold leading-tight tracking-tight text-[#24343C] sm:text-[2rem]">
              {chapter.title}
            </h1>
            <p className="relative mt-1.5 text-sm text-[#6D6656] sm:text-base">{chapter.subtitle}</p>
            <p className="relative mt-3 text-sm leading-relaxed text-[#4A5560]">
              {chapter.introduction}
            </p>
            <p className="relative mt-3 flex items-center gap-1.5 text-[11px] text-[#9A9280]">
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              Sumber: {chapter.sourceFile} ({chapter.sourcePagesCount} hal.)
            </p>
          </header>

          {/* Objectives */}
          <section data-reveal className="board-card mt-4 p-4 sm:p-5">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-[#24343C]">
              <Target className="h-4 w-4 text-[#2E5A6B]" aria-hidden="true" /> Yang akan kamu pelajari
            </h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {chapter.learningObjectives.map((objective, index) => (
                <li
                  key={index}
                  className="flex gap-2 rounded-lg border border-[#E6DDCA] bg-[#F4EEDF]/60 px-3 py-2 text-xs leading-relaxed text-[#4A5560]"
                >
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#FFFCF4] text-[10px] font-semibold text-[#2E5A6B]">
                    {index + 1}
                  </span>
                  <span>{objective}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Concept overview */}
          <section data-reveal className="board-card mt-4 p-4 sm:p-5">
            <h2 className="text-sm font-semibold text-[#24343C]">Gambaran konsep</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4A5560]">{chapter.conceptOverview}</p>
          </section>

          <div data-reveal className="mt-4">
            <ConceptDiagram diagram={chapter.diagram} />
          </div>

          {/* Lesson sections */}
          <div className="mt-8 space-y-4">
            {chapter.sections.map((section, sectionIndex) => {
              const [firstParagraph, ...restParagraphs] = section.paragraphs;
              return (
                <section
                  key={section.id}
                  id={section.id}
                  data-reveal
                  className="board-card scroll-mt-24 p-4 sm:p-5"
                >
                  <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#E9EFE8] text-[10px] font-semibold text-[#2E5A6B]">
                      {String(sectionIndex + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-base font-semibold text-[#24343C] sm:text-lg">
                          {section.title}
                        </h2>
                        <SourceBadge type={section.sourceType} />
                        {section.sourcePage ? (
                          <span className="text-[11px] text-[#9A9280]">{section.sourcePage}</span>
                        ) : null}
                      </div>
                    </div>
                  </div>

                  <div className="editorial-prose mt-3 text-[0.95rem]">
                    {firstParagraph ? <p>{firstParagraph}</p> : null}

                    {section.bulletPoints ? (
                      <ul className="list-disc">
                        {section.bulletPoints.map((point, index) => (
                          <li key={index}>{point}</li>
                        ))}
                      </ul>
                    ) : null}

                    {restParagraphs.length > 0 ? (
                      <details className="mt-1">
                        <summary className="cursor-pointer text-xs font-medium text-[#2E5A6B] marker:text-[#9A9280]">
                          Lanjut baca ({restParagraphs.length} paragraf)
                        </summary>
                        <div className="mt-2 space-y-2">
                          {restParagraphs.map((paragraph, index) => (
                            <p key={index}>{paragraph}</p>
                          ))}
                        </div>
                      </details>
                    ) : null}
                  </div>

                  {section.table ? (
                    <div className="mt-4 overflow-x-auto rounded-lg border border-[#E6DDCA]">
                      <table className="w-full min-w-[420px] border-collapse text-sm">
                        <thead>
                          <tr className="bg-[#F4EEDF] text-left">
                            {section.table.headers.map((header) => (
                              <th
                                key={header}
                                className="border-b border-[#E6DDCA] px-3.5 py-2.5 font-semibold text-[#24343C]"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {section.table.rows.map((row, rowIndex) => (
                            <tr key={rowIndex} className="border-b border-[#EFE7D6] last:border-0">
                              {row.map((cell, cellIndex) => (
                                <td
                                  key={cellIndex}
                                  className="px-3.5 py-2.5 align-top text-[#4A5560]"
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
              );
            })}
          </div>

          {/* Code lab */}
          <section id="lab-kode" data-reveal className="mt-10 scroll-mt-24">
            <SectionHeading
              icon={SquareCode}
              title="Lab kode"
              note={`${chapter.codeExamples.length} contoh`}
            />
            <div className="mt-4 space-y-4">
              {chapter.codeExamples.map((example) => (
                <div key={example.id} className="board-card overflow-hidden">
                  <div className="flex flex-wrap items-center gap-2 border-b border-[#E6DDCA] bg-[#F4EEDF]/60 px-4 py-2.5">
                    <h3 className="text-sm font-semibold text-[#24343C]">{example.title}</h3>
                    <SourceBadge type={example.sourceType} />
                    {example.sourcePage ? (
                      <span className="text-[11px] text-[#9A9280]">{example.sourcePage}</span>
                    ) : null}
                  </div>
                  <div className="p-3 sm:p-4">
                    <p className="text-xs leading-relaxed text-[#6D6656]">{example.description}</p>
                    <div className="mt-3 grid gap-3 lg:grid-cols-[1.45fr_0.55fr]">
                      <CodeBlock
                        code={example.code}
                        title={`${example.title} — Java`}
                        maxHeight={420}
                      />
                      <div className="flex flex-col gap-3">
                        <div className="chalkboard rounded-xl p-3.5">
                          <p className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8FB0AA]">
                            <Terminal className="h-3 w-3" aria-hidden="true" /> Output
                          </p>
                          <pre className="whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-[#A9D3A6]">
                            {example.expectedOutput}
                          </pre>
                        </div>
                        <div className="rounded-xl border border-[#E6DDCA] bg-[#F4EEDF] p-3.5">
                          <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wide text-[#6D6656]">
                            Telusur kode
                          </p>
                          <ol className="space-y-1.5">
                            {example.walkthrough.map((step, index) => (
                              <li
                                key={index}
                                className="flex gap-2 text-[11px] leading-relaxed text-[#4A5560]"
                              >
                                <span className="font-semibold text-[#2E5A6B]">{index + 1}.</span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ol>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Checkpoints */}
          <section id="checkpoint" data-reveal className="mt-10 scroll-mt-24">
            <div className="board-card overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6DDCA] bg-[#E9EFE8]/60 px-4 py-3">
                <div className="flex items-center gap-2">
                  <ListChecks className="h-5 w-5 text-[#2E5A6B]" aria-hidden="true" />
                  <h2 className="text-lg font-semibold tracking-tight text-[#24343C]">
                    Latihan soal
                  </h2>
                </div>
                <span className="rounded-full border border-[#D5DCCF] bg-[#FFFCF4] px-2.5 py-0.5 text-[11px] font-medium text-[#4A6E5E]">
                  {passedCheckpoints}/{chapter.checkpoints.length} selesai
                </span>
              </div>
              <div className="space-y-4 p-4 sm:p-5">
                {chapter.checkpoints.map((checkpoint) => (
                  <CheckpointRouter key={checkpoint.id} checkpoint={checkpoint} />
                ))}
              </div>
            </div>
          </section>

          {/* Summary */}
          <section id="ringkasan" data-reveal className="board-card mt-6 scroll-mt-24 p-4 sm:p-5">
            <h2 className="flex items-center gap-2 text-lg font-semibold tracking-tight text-[#24343C]">
              <CheckCircle2 className="h-5 w-5 text-[#3F7A5E]" aria-hidden="true" /> Ringkasan bab
            </h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {chapter.summary.map((point, index) => (
                <li
                  key={index}
                  className="flex gap-2 rounded-lg border border-[#E6DDCA] bg-[#F4EEDF]/50 px-3 py-2 text-xs leading-relaxed text-[#4A5560]"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#3F7A5E]" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Appendix (collapsed to keep the page light) */}
          <details data-reveal className="appendix board-card mt-6 overflow-hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5 sm:px-5">
              <span className="flex items-center gap-2 text-sm font-semibold text-[#24343C]">
                <BookOpen className="h-4 w-4 text-[#5C7F6D]" aria-hidden="true" /> Lampiran: istilah,
                kesalahan umum, diskusi &amp; praktikum
              </span>
              <ChevronDown
                className="appendix-chevron h-4 w-4 shrink-0 text-[#6D6656] transition-transform"
                aria-hidden="true"
              />
            </summary>
            <div className="space-y-8 border-t border-[#E6DDCA] px-4 py-5 sm:px-5">
              {/* Terminology */}
              <section>
                <h3 className="text-sm font-semibold text-[#24343C]">Istilah penting</h3>
                <dl className="mt-3 grid gap-2 sm:grid-cols-2">
                  {chapter.terminology.map((item) => (
                    <div
                      key={item.term}
                      className="rounded-lg border border-[#E6DDCA] bg-[#F4EEDF]/50 p-3"
                    >
                      <dt className="text-xs font-semibold text-[#24343C]">{item.term}</dt>
                      <dd className="mt-1 text-xs leading-relaxed text-[#4A5560]">
                        {item.definition}
                        {item.sourcePage ? (
                          <span className="ml-1 text-[10px] text-[#9A9280]">({item.sourcePage})</span>
                        ) : null}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>

              {/* Common mistakes */}
              <section>
                <h3 className="flex items-center gap-2 text-sm font-semibold text-[#24343C]">
                  <AlertTriangle className="h-4 w-4 text-[#A66A2C]" aria-hidden="true" /> Kesalahan
                  umum
                </h3>
                <div className="mt-3 space-y-3">
                  {chapter.commonMistakes.map((mistake, index) => (
                    <div
                      key={index}
                      className="rounded-lg border border-[#EED2D2] bg-[#FDF3F3] p-3.5"
                    >
                      <h4 className="text-sm font-semibold text-[#7A2E2E]">{mistake.title}</h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#4A5560]">
                        {mistake.description}
                      </p>
                      {mistake.wrongCode ? (
                        <div className="mt-2.5">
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

              {/* Discussion */}
              <section>
                <h3 className="flex items-center gap-2 text-sm font-semibold text-[#24343C]">
                  <MessageCircleQuestion className="h-4 w-4 text-[#5C7F6D]" aria-hidden="true" />{" "}
                  Pertanyaan diskusi
                </h3>
                <ul className="mt-3 space-y-2">
                  {chapter.discussionQuestions.map((question, index) => (
                    <li
                      key={index}
                      className="flex gap-2 text-xs leading-relaxed text-[#4A5560]"
                    >
                      <span className="font-semibold text-[#5C7F6D]">{index + 1}.</span>
                      <span>{question}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Lab */}
              <section>
                <h3 className="flex items-center gap-2 text-sm font-semibold text-[#24343C]">
                  <FlaskConical className="h-4 w-4 text-[#A66A2C]" aria-hidden="true" /> Eksperimen
                  praktikum
                </h3>
                <div className="mt-3 space-y-3">
                  {chapter.labExperiments.map((lab, index) => (
                    <div key={index} className="rounded-lg border border-[#E6DDCA] bg-[#FFFCF4] p-3.5">
                      <h4 className="text-xs font-semibold text-[#24343C]">{lab.title}</h4>
                      <ol className="mt-1.5 space-y-1">
                        {lab.instructions.map((instruction, stepIndex) => (
                          <li
                            key={stepIndex}
                            className="flex gap-2 text-xs leading-relaxed text-[#4A5560]"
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

              {/* References */}
              <section>
                <h3 className="text-xs font-semibold text-[#24343C]">Referensi sumber</h3>
                <ul className="mt-2 space-y-1">
                  {chapter.sourceReferences.map((reference, index) => (
                    <li key={index} className="text-[11px] text-[#6D6656]">
                      • {reference}
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </details>

          {/* Prev / Next */}
          <nav
            aria-label="Navigasi antar bab"
            className="mt-8 flex flex-col gap-3 border-t border-[#E6DDCA] pt-6 sm:flex-row sm:justify-between"
          >
            {prev ? (
              <Button asChild variant="secondary" className="justify-start">
                <Link href={`/materi/${prev.slug}`}>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span className="flex flex-col items-start">
                    <span className="text-[11px] text-[#6D6656]">Sebelumnya</span>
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
                    <span className="text-[11px] text-[#6D6656]">Selanjutnya</span>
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

        {/* Progress panel */}
        <aside className="order-3">
          <div className="space-y-4 lg:sticky lg:top-20">
            <div className="board-card p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#6D6656]">
                Progres bab
              </p>
              <div className="mt-3 flex items-center justify-between text-sm">
                <span className="text-[#24343C]">
                  {passedCheckpoints}/{chapter.checkpoints.length} latihan
                </span>
                <span className="font-medium text-[#2E5A6B]">{checkpointProgress}%</span>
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
                  {isCompleted ? "Batalkan selesai" : "Tandai selesai"}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={() => toggleBookmarkChapter(chapter.id)}
                >
                  {isBookmarked ? (
                    <>
                      <BookmarkCheck className="h-3.5 w-3.5 text-[#2E5A6B]" aria-hidden="true" />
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
                    <ClipboardList className="h-3.5 w-3.5" aria-hidden="true" /> Latihan bab
                  </Link>
                </Button>
              </div>
            </div>

            <div className="board-card p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#6D6656]">
                Bab ini
              </p>
              <dl className="mt-2.5 space-y-1.5 text-xs">
                <div className="flex items-center justify-between">
                  <dt className="text-[#6D6656]">Bagian</dt>
                  <dd className="font-medium text-[#24343C]">{chapter.sections.length}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[#6D6656]">Demo kode</dt>
                  <dd className="font-medium text-[#24343C]">{chapter.codeExamples.length}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[#6D6656]">Latihan</dt>
                  <dd className="font-medium text-[#24343C]">{chapter.checkpoints.length}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[#6D6656]">Estimasi</dt>
                  <dd className="font-medium text-[#24343C]">±{chapter.estimatedMinutes} mnt</dd>
                </div>
              </dl>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}