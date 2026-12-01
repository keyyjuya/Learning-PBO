"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2, Compass, Play } from "lucide-react";
import { ALL_CHAPTERS } from "@/content/chapters";
import { useLearningStore } from "@/stores/useLearningStore";
import { Progress } from "@/components/ui/progress";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ModulePath() {
  const router = useRouter();
  const hasHydrated = useLearningStore((s) => s.hasHydrated);
  const completedChapters = useLearningStore((s) => s.completedChapters);
  const completedCheckpoints = useLearningStore((s) => s.completedCheckpoints);
  const lastVisitedChapter = useLearningStore((s) => s.lastVisitedChapter);

  const nextChapter =
    ALL_CHAPTERS.find((chapter) => !completedChapters.includes(chapter.id)) ?? ALL_CHAPTERS[0];
  const continueChapter =
    (lastVisitedChapter && ALL_CHAPTERS.find((chapter) => chapter.slug === lastVisitedChapter)) ||
    nextChapter;

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#4F827D]">
            <Compass className="h-3.5 w-3.5" aria-hidden="true" /> Jalur Belajar 8 Modul
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#17212B]">
            Ikuti urutan modul, dari dasar sampai Java I/O
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#64748B]">
            Setiap bab memuat rangkuman, contoh kode Java, checkpoint interaktif, dan ringkasan.
            Progres di bawah mengikuti aktivitas Anda di browser ini.
          </p>
        </div>
        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center">
          <Select
            label="Lompat ke modul"
            hideLabel
            value=""
            onChange={(value) => {
              const chapter = ALL_CHAPTERS.find((item) => item.slug === value);
              if (chapter) router.push(`/materi/${chapter.slug}`);
            }}
            options={[
              { value: "", label: "Lompat ke modul…" },
              ...ALL_CHAPTERS.map((chapter) => ({
                value: chapter.slug,
                label: `Bab ${String(chapter.number).padStart(2, "0")} — ${chapter.title}`,
              })),
            ]}
            className="sm:w-[260px]"
          />
          <Button asChild className="shrink-0">
            <Link href={`/materi/${continueChapter.slug}`}>
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              {lastVisitedChapter ? "Lanjutkan" : "Mulai"}
            </Link>
          </Button>
        </div>
      </div>

      <ol className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {ALL_CHAPTERS.map((chapter) => {
          const isCompleted = completedChapters.includes(chapter.id);
          const passed = chapter.checkpoints.filter((checkpoint) => completedCheckpoints[checkpoint.id]).length;
          const pct = Math.round((passed / chapter.checkpoints.length) * 100);
          return (
            <li key={chapter.id}>
              <Link
                href={`/materi/${chapter.slug}`}
                className="group card-lift relative flex h-full flex-col overflow-hidden rounded-xl border border-[#E5EAF0] bg-white p-4 hover:border-[#9DB8D2]"
              >
                <span
                  className={cn(
                    "absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-[#315E8A] to-[#4F827D] transition-transform duration-300 group-hover:scale-x-100",
                    pct > 0 && "scale-x-100"
                  )}
                  aria-hidden="true"
                />
                <div className="flex items-center justify-between">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F1F6FA] text-xs font-semibold text-[#315E8A]">
                    {String(chapter.number).padStart(2, "0")}
                  </span>
                  {isCompleted ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#EFF8F4] px-2 py-0.5 text-[10px] font-medium text-[#34765B]">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" /> Selesai
                    </span>
                  ) : (
                    <span className="text-[11px] font-medium text-[#94A3B8]">{pct}%</span>
                  )}
                </div>
                <h3 className="mt-3 text-sm font-semibold leading-snug text-[#17212B] group-hover:text-[#315E8A]">
                  {chapter.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-[#64748B]">
                  {chapter.subtitle}
                </p>
                <Progress value={isCompleted ? 100 : pct} className="mt-3 h-1" />
                <div className="mt-2 flex items-center justify-between text-[11px] text-[#94A3B8]">
                  <span>{passed}/{chapter.checkpoints.length} checkpoint</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:text-[#315E8A]"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            </li>
          );
        })}
      </ol>

      {!hasHydrated ? (
        <p className="mt-3 text-[11px] text-[#94A3B8]">Memuat progres lokal…</p>
      ) : null}
    </div>
  );
}