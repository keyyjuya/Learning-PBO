import type { Metadata } from "next";
import { Clock, ListChecks, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ALL_CHAPTERS } from "@/content/chapters";
import { PageHeader } from "@/components/layout/page-header";
import { ChapterExplorer } from "@/components/materi/chapter-explorer";

export const metadata: Metadata = {
  title: "Materi Pembelajaran",
  description:
    "Delapan bab PBO dari pengenalan Java hingga penanganan kesalahan dan Java I/O, dirangkum dari modul asli.",
};

export default function MateriPage() {
  const totalMinutes = ALL_CHAPTERS.reduce((sum, chapter) => sum + chapter.estimatedMinutes, 0);
  const totalCheckpoints = ALL_CHAPTERS.reduce(
    (sum, chapter) => sum + chapter.checkpoints.length,
    0
  );

  return (
    <>
      <PageHeader
        eyebrow="Materi"
        title="Delapan bab Pemrograman Berorientasi Objek"
        description="Setiap bab memuat tujuan pembelajaran, rangkuman konsep, contoh kode Java dengan telusur, diagram, kesalahan umum, checkpoint interaktif, dan ringkasan. Materi mengikuti isi modul asli."
      >
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="default">{ALL_CHAPTERS.length} modul</Badge>
          <Badge variant="secondary">
            <Clock className="h-3 w-3" aria-hidden="true" /> ±{totalMinutes} menit
          </Badge>
          <Badge variant="accent">
            <ListChecks className="h-3 w-3" aria-hidden="true" /> {totalCheckpoints} checkpoint
          </Badge>
          <Badge variant="warm">
            <Sparkles className="h-3 w-3" aria-hidden="true" /> 6 jenis latihan
          </Badge>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
        <ChapterExplorer chapters={ALL_CHAPTERS} />
      </div>
    </>
  );
}