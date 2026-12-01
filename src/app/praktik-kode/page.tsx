import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { Alert } from "@/components/ui/alert";
import { ALL_CHAPTERS } from "@/content/chapters";
import { CodePracticeClient, type CodePracticeGroup } from "@/components/code/code-practice-client";

export const metadata: Metadata = {
  title: "Praktik Kode Java",
  description:
    "Latih penulisan kode Java dengan Monaco Editor, contoh snippet dari tiap bab, prediksi output, dan pembahasan.",
};

export default function PraktikKodePage() {
  const groups: CodePracticeGroup[] = ALL_CHAPTERS.map((chapter) => ({
    chapterId: chapter.id,
    chapterNumber: chapter.number,
    chapterTitle: chapter.title,
    chapterSlug: chapter.slug,
    snippets: chapter.codeExamples.map((example) => ({
      id: example.id,
      title: example.title,
      description: example.description,
      code: example.code,
      expectedOutput: example.expectedOutput,
      walkthrough: example.walkthrough,
    })),
  })).filter((group) => group.snippets.length > 0);

  return (
    <>
      <PageHeader
        eyebrow="Praktik Kode"
        title="Ruang Latihan Kode Java"
        description="Baca, ubah, dan salin contoh kode Java dari seluruh modul. Tuliskan prediksi output Anda, lalu bandingkan dengan output diharapkan dan pembahasan langkah demi langkah."
      />
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
        <Alert variant="info" className="mb-6">
          <strong className="font-semibold">Catatan penting:</strong> editor ini adalah mode{" "}
          <em>Code Practice</em>, bukan runtime Java. Kode tidak dikompilasi atau dieksekusi di
          browser, sehingga tidak ada hasil kompilasi palsu yang ditampilkan.
        </Alert>
        <CodePracticeClient groups={groups} />
      </div>
    </>
  );
}