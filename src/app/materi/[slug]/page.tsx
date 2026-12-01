import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ALL_CHAPTERS, getChapterBySlug } from "@/content/chapters";
import { ChapterReader } from "@/components/chapter/chapter-reader";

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
    title: `Bab ${String(chapter.number).padStart(2, "0")} — ${chapter.title}`,
    description: chapter.subtitle,
  };
}

export default async function ChapterPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const chapter = getChapterBySlug(slug);
  if (!chapter) notFound();

  const index = ALL_CHAPTERS.findIndex((c) => c.id === chapter.id);
  const prev = index > 0 ? ALL_CHAPTERS[index - 1] : null;
  const next = index < ALL_CHAPTERS.length - 1 ? ALL_CHAPTERS[index + 1] : null;

  return <ChapterReader chapter={chapter} chapters={ALL_CHAPTERS} prev={prev} next={next} />;
}
