"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen, ClipboardList, Code2 } from "lucide-react";
import { CodePracticeSnippet, JavaCodePractice } from "@/components/code/java-code-practice";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export interface CodePracticeGroup {
  chapterId: string;
  chapterNumber: number;
  chapterTitle: string;
  chapterSlug: string;
  snippets: CodePracticeSnippet[];
}

export function CodePracticeClient({ groups }: { groups: CodePracticeGroup[] }) {
  const [activeChapterId, setActiveChapterId] = useState(groups[0]?.chapterId ?? "");
  const active = groups.find((group) => group.chapterId === activeChapterId) ?? groups[0];

  if (!active) {
    return <p className="text-sm text-[#6D6656]">Belum ada contoh kode untuk dilatih.</p>;
  }

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-[#E6DDCA] bg-[#FFFCF4] p-4 shadow-[0_1px_2px_rgba(23,33,43,0.03)]">
        <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
          <Select
            id="pilih-bab-kode"
            label="Pilih bab sumber contoh kode"
            value={active.chapterId}
            onChange={setActiveChapterId}
            icon={Code2}
            options={groups.map((group) => ({
              value: group.chapterId,
              label: `Modul ${group.chapterNumber} — ${group.chapterTitle}`,
            }))}
            className="max-w-xl"
          />
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="secondary" size="sm">
              <Link href={`/materi/${active.chapterSlug}`}>
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" /> Baca materi
              </Link>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <Link href={`/latihan/${active.chapterSlug}`}>
                <ClipboardList className="h-3.5 w-3.5" aria-hidden="true" /> Latihan bab
              </Link>
            </Button>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#EFE7D6] pt-3">
          <Badge variant="default">
            <Code2 className="h-3 w-3" aria-hidden="true" /> {active.snippets.length} contoh kode
          </Badge>
          <Badge variant="secondary">Modul {active.chapterNumber}</Badge>
          <p className="text-xs text-[#6D6656]">
            Pilih contoh, tulis prediksi output, lalu bandingkan dengan pembahasan.
          </p>
        </div>
      </div>

      <JavaCodePractice key={active.chapterId} snippets={active.snippets} />
    </div>
  );
}