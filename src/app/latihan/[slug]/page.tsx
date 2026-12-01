import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen } from "lucide-react";
import { ALL_CHAPTERS, getChapterBySlug } from "@/content/chapters";
import { getQuestionsByChapter } from "@/content/assessments/question-bank";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/layout/page-header";
import { PracticeCenterClient } from "@/components/practice/practice-center-client";

export function generateStaticParams() {
  return ALL_CHAPTERS.map((chapter) => ({ slug: chapter.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const chapter = getChapterBySlug(slug);
  if (!chapter) return { title: "Bab tidak ditemukan" };
  return {
    title: `Latihan Bab ${String(chapter.number).padStart(2, "0")} — ${chapter.title}`,
    description: `Latihan soal untuk ${chapter.title}.`,
  };
}

export default async function ChapterExercisePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const chapter = getChapterBySlug(slug);
  if (!chapter) notFound();

  const questions = getQuestionsByChapter(chapter.id);

  return (
    <>
      <PageHeader
        eyebrow={`Latihan Modul ${String(chapter.number).padStart(2, "0")}`}
        title={chapter.title}
        description={`Latihan soal khusus bab ini. Bandingkan juga dengan materi bab untuk memperkuat pemahaman konsep.`}
      >
        <div className="flex flex-wrap gap-2">
          <Button asChild variant="secondary" size="sm">
            <Link href={`/materi/${chapter.slug}`}>
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" /> Baca materi bab ini
            </Link>
          </Button>
          <Button asChild variant="ghost" size="sm">
            <Link href="/latihan">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Semua latihan
            </Link>
          </Button>
        </div>
      </PageHeader>
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
        <PracticeCenterClient
          questions={questions}
          initialChapterId={chapter.id}
          lockChapter
        />
      </div>
    </>
  );
}
