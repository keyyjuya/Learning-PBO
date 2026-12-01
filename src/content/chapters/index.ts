import { chapter01 } from "./chapter-01";
import { chapter02 } from "./chapter-02";
import { chapter03 } from "./chapter-03";
import { chapter04 } from "./chapter-04";
import { chapter05 } from "./chapter-05";
import { chapter06 } from "./chapter-06";
import { chapter07 } from "./chapter-07";
import { chapter08 } from "./chapter-08";
import type { ChapterData } from "@/types/curriculum";

export const ALL_CHAPTERS: ChapterData[] = [
  chapter01,
  chapter02,
  chapter03,
  chapter04,
  chapter05,
  chapter06,
  chapter07,
  chapter08,
];

export function getChapterBySlug(slug: string): ChapterData | undefined {
  return ALL_CHAPTERS.find((ch) => ch.slug === slug);
}

export function getChapterById(id: string): ChapterData | undefined {
  return ALL_CHAPTERS.find((ch) => ch.id === id);
}
