"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  FileText,
  ListChecks,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import type { ChapterData } from "@/types/curriculum";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Select } from "@/components/ui/select";
import { useLearningStore } from "@/stores/useLearningStore";
import { cn } from "@/lib/utils";

type StatusFilter = "all" | "not-started" | "in-progress" | "completed" | "bookmarked";

interface ChapterExplorerProps {
  chapters: ChapterData[];
}

export function ChapterExplorer({ chapters }: ChapterExplorerProps) {
  const hasHydrated = useLearningStore((s) => s.hasHydrated);
  const completedChapters = useLearningStore((s) => s.completedChapters);
  const completedCheckpoints = useLearningStore((s) => s.completedCheckpoints);
  const practiceAttempts = useLearningStore((s) => s.practiceAttempts);
  const bookmarkedChapters = useLearningStore((s) => s.bookmarkedChapters);
  const lastVisitedChapter = useLearningStore((s) => s.lastVisitedChapter);

  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [sort, setSort] = useState("default");

  const items = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    const enriched = chapters.map((chapter) => {
      const passed = chapter.checkpoints.filter((checkpoint) => completedCheckpoints[checkpoint.id]).length;
      const attempted = Object.values(practiceAttempts).filter(
        (attempt) => attempt.chapterId === chapter.id
      ).length;
      const isCompleted = completedChapters.includes(chapter.id);
      const inProgress =
        !isCompleted &&
        (passed > 0 || attempted > 0 || lastVisitedChapter === chapter.slug);
      return {
        chapter,
        passed,
        attempted,
        isCompleted,
        inProgress,
        isBookmarked: bookmarkedChapters.includes(chapter.id),
        progress: Math.round((passed / chapter.checkpoints.length) * 100),
      };
    });

    const filtered = enriched.filter((item) => {
      if (
        normalized &&
        !item.chapter.title.toLowerCase().includes(normalized) &&
        !item.chapter.subtitle.toLowerCase().includes(normalized) &&
        !`modul ${item.chapter.number}`.includes(normalized) &&
        !`bab ${item.chapter.number}`.includes(normalized)
      ) {
        return false;
      }
      switch (status) {
        case "completed":
          return item.isCompleted;
        case "in-progress":
          return item.inProgress;
        case "not-started":
          return !item.isCompleted && !item.inProgress;
        case "bookmarked":
          return item.isBookmarked;
        default:
          return true;
      }
    });

    switch (sort) {
      case "fastest":
        return [...filtered].sort(
          (a, b) => a.chapter.estimatedMinutes - b.chapter.estimatedMinutes
        );
      case "longest":
        return [...filtered].sort(
          (a, b) => b.chapter.estimatedMinutes - a.chapter.estimatedMinutes
        );
      case "checkpoints":
        return [...filtered].sort(
          (a, b) => b.chapter.checkpoints.length - a.chapter.checkpoints.length
        );
      default:
        return [...filtered].sort((a, b) => a.chapter.number - b.chapter.number);
    }
  }, [
    chapters,
    query,
    status,
    sort,
    completedChapters,
    completedCheckpoints,
    practiceAttempts,
    bookmarkedChapters,
    lastVisitedChapter,
  ]);

  const completedCount = chapters.filter((chapter) => completedChapters.includes(chapter.id)).length;

  return (
    <div>
      <div className="rounded-xl border border-[#E6DDCA] bg-[#FFFCF4] p-4 shadow-[0_1px_2px_rgba(23,33,43,0.03)]">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end">
          <div className="flex-1">
            <label htmlFor="cari-bab" className="mb-1.5 block text-xs font-medium text-[#6D6656]">
              Cari modul
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9A9280]"
                aria-hidden="true"
              />
              <input
                id="cari-bab"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Cari judul atau kata kunci, mis. inheritance…"
                className="h-9 w-full rounded-md border border-[#E6DDCA] bg-[#FFFCF4] pl-9 pr-3 text-sm text-[#24343C] placeholder:text-[#9A9280] transition-colors hover:border-[#CBBFA8] focus-visible:border-[#2E5A6B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5A6B]/25"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:w-[420px]">
            <Select
              id="filter-status"
              label="Status"
              value={status}
              onChange={(value) => setStatus(value as StatusFilter)}
              icon={SlidersHorizontal}
              options={[
                { value: "all", label: "Semua status" },
                { value: "not-started", label: "Belum dimulai" },
                { value: "in-progress", label: "Sedang dipelajari" },
                { value: "completed", label: "Selesai" },
                { value: "bookmarked", label: "Disimpan" },
              ]}
            />
            <Select
              id="sort-chapter"
              label="Urutkan"
              value={sort}
              onChange={setSort}
              options={[
                { value: "default", label: "Urutan modul" },
                { value: "fastest", label: "Paling singkat" },
                { value: "longest", label: "Paling lengkap" },
                { value: "checkpoints", label: "Checkpoint terbanyak" },
              ]}
            />
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#EFE7D6] pt-3">
          <p className="text-xs text-[#6D6656]">
            Menampilkan <span className="font-semibold text-[#24343C]">{items.length}</span> dari{" "}
            {chapters.length} modul
            {hasHydrated ? (
              <span className="text-[#9A9280]"> · {completedCount} selesai</span>
            ) : null}
          </p>
          {query || status !== "all" || sort !== "default" ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => {
                setQuery("");
                setStatus("all");
                setSort("default");
              }}
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Reset
            </Button>
          ) : null}
        </div>
      </div>

      {items.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-[#E6DDCA] bg-[#F4EEDF] p-10 text-center">
          <p className="text-sm font-medium text-[#24343C]">Tidak ada modul yang cocok</p>
          <p className="mt-1 text-sm text-[#6D6656]">
            Coba ubah kata kunci atau filter status yang Anda pilih.
          </p>
        </div>
      ) : (
        <ol className="mt-6 grid gap-4 lg:grid-cols-2">
          {items.map(({ chapter, passed, progress, isCompleted, inProgress, isBookmarked }) => (
            <li key={chapter.id}>
              <Link
                href={`/materi/${chapter.slug}`}
                className="group card-lift relative flex h-full flex-col overflow-hidden rounded-xl border border-[#E6DDCA] bg-[#FFFCF4] p-5 hover:border-[#C9B891]"
              >
                <span
                  className={cn(
                    "absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-[#2E5A6B] to-[#5C7F6D] transition-transform duration-300 group-hover:scale-x-100",
                    progress > 0 && "scale-x-100"
                  )}
                  aria-hidden="true"
                />
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#E9EFE8] text-sm font-semibold text-[#2E5A6B]">
                      {String(chapter.number).padStart(2, "0")}
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {isCompleted ? (
                        <Badge variant="success">
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" /> Selesai
                        </Badge>
                      ) : inProgress ? (
                        <Badge variant="default">Sedang dipelajari</Badge>
                      ) : (
                        <Badge variant="secondary">Belum dimulai</Badge>
                      )}
                      {isBookmarked ? (
                        <span className="inline-flex items-center gap-1 text-[11px] text-[#2E5A6B]">
                          <Bookmark className="h-3 w-3 fill-current" aria-hidden="true" /> Disimpan
                        </span>
                      ) : null}
                    </div>
                  </div>
                  <ArrowRight
                    className="mt-1 h-4 w-4 shrink-0 text-[#CBBFA8] transition-transform group-hover:translate-x-0.5 group-hover:text-[#2E5A6B]"
                    aria-hidden="true"
                  />
                </div>

                <h2 className="mt-3.5 text-base font-semibold leading-snug text-[#24343C] group-hover:text-[#2E5A6B]">
                  {chapter.title}
                </h2>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-[#6D6656]">
                  {chapter.subtitle}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-1.5">
                  <Badge variant="secondary">
                    <Clock className="h-3 w-3" aria-hidden="true" /> ±{chapter.estimatedMinutes} menit
                  </Badge>
                  <Badge variant="warm">
                    <FileText className="h-3 w-3" aria-hidden="true" /> {chapter.sourcePagesCount} hal.
                  </Badge>
                  <Badge variant="accent">
                    <ListChecks className="h-3 w-3" aria-hidden="true" /> {chapter.checkpoints.length} checkpoint
                  </Badge>
                </div>

                <div className="mt-3">
                  <div className="mb-1 flex items-center justify-between text-[11px] text-[#9A9280]">
                    <span>
                      {passed}/{chapter.checkpoints.length} checkpoint lulus
                    </span>
                    <span className="font-medium text-[#2E5A6B]">{isCompleted ? 100 : progress}%</span>
                  </div>
                  <Progress value={isCompleted ? 100 : progress} className="h-1.5" />
                </div>
              </Link>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}