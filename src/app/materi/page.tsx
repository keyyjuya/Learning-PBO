import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ALL_CHAPTERS } from "@/content/chapters";
import { PageHeader } from "@/components/layout/page-header";
import { MotionReveal } from "@/components/layout/motion-reveal";

export const metadata: Metadata = {
  title: "Materi Pembelajaran",
  description:
    "Delapan bab PBO dari pengenalan Java hingga penanganan kesalahan dan Java I/O, dirangkum dari modul asli.",
};

export default function MateriPage() {
  return (
    <>
      <PageHeader
        eyebrow="Materi"
        title="Delapan bab Pemrograman Berorientasi Objek"
        description="Setiap bab memuat tujuan pembelajaran, rangkuman konsep, contoh kode Java dengan telusur, diagram, kesalahan umum, checkpoint interaktif, dan ringkasan. Materi mengikuti isi modul asli."
      />

      <MotionReveal className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6">
        <ol className="grid gap-4 lg:grid-cols-2">
          {ALL_CHAPTERS.map((chapter) => (
            <li key={chapter.id} data-reveal>
              <Link
                href={`/materi/${chapter.slug}`}
                className="group flex h-full flex-col rounded-lg border border-[#E5EAF0] bg-white p-5 transition-colors hover:border-[#315E8A]"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F1F6FA] text-sm font-semibold text-[#315E8A]">
                    {String(chapter.number).padStart(2, "0")}
                  </span>
                  <ArrowRight
                    className="mt-1 h-4 w-4 text-[#94A3B8] transition-transform group-hover:translate-x-0.5 group-hover:text-[#315E8A]"
                    aria-hidden="true"
                  />
                </div>
                <h2 className="mt-3.5 text-base font-semibold leading-snug text-[#17212B] group-hover:text-[#315E8A]">
                  {chapter.title}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#64748B]">
                  {chapter.subtitle}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <Badge variant="secondary">
                    <Clock className="h-3 w-3" aria-hidden="true" /> ±{chapter.estimatedMinutes}{" "}
                    menit
                  </Badge>
                  <Badge variant="warm">
                    <FileText className="h-3 w-3" aria-hidden="true" /> {chapter.sourcePagesCount}{" "}
                    halaman sumber
                  </Badge>
                  <Badge variant="accent">{chapter.checkpoints.length} checkpoint</Badge>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </MotionReveal>
    </>
  );
}
