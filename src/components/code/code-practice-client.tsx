"use client";

import { useState } from "react";
import { CodePracticeSnippet, JavaCodePractice } from "@/components/code/java-code-practice";

export interface CodePracticeGroup {
  chapterId: string;
  chapterNumber: number;
  chapterTitle: string;
  snippets: CodePracticeSnippet[];
}

export function CodePracticeClient({ groups }: { groups: CodePracticeGroup[] }) {
  const [activeChapterId, setActiveChapterId] = useState(groups[0]?.chapterId ?? "");
  const active = groups.find((g) => g.chapterId === activeChapterId) ?? groups[0];

  if (!active) {
    return <p className="text-sm text-[#64748B]">Belum ada contoh kode untuk dilatih.</p>;
  }

  return (
    <div className="space-y-5">
      <div>
        <label htmlFor="pilih-bab-kode" className="text-xs font-medium text-[#64748B]">
          Pilih bab sumber contoh kode
        </label>
        <select
          id="pilih-bab-kode"
          value={active.chapterId}
          onChange={(event) => setActiveChapterId(event.target.value)}
          className="mt-1.5 w-full max-w-md rounded-md border border-[#E5EAF0] bg-white px-3 py-2 text-sm text-[#17212B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315E8A]"
        >
          {groups.map((group) => (
            <option key={group.chapterId} value={group.chapterId}>
              Modul {group.chapterNumber} — {group.chapterTitle}
            </option>
          ))}
        </select>
      </div>

      <JavaCodePractice key={active.chapterId} snippets={active.snippets} />
    </div>
  );
}