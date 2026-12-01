import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileCode2,
  Info,
  ListChecks,
  Play,
  Timer,
  Trophy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert } from "@/components/ui/alert";
import { Accordion } from "@/components/ui/accordion";
import { PageHeader } from "@/components/layout/page-header";
import { ExamStartButton } from "@/components/exam/exam-start-button";
import {
  UAS_COMPREHENSIVE_BLUEPRINT,
  UAS_SIMULATION_DURATION_SECONDS,
} from "@/content/assessments/uas-comprehensive";
import { UAS_QUESTIONS } from "@/content/assessments/question-bank";
import { formatDurationMinutes } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Simulasi UAS",
  description:
    "Paket simulasi UAS komprehensif 40 soal, 120 menit, mencakup Modul 1–8 dengan penilaian otomatis dan evaluasi rubrik.",
};

const COMPOSITION_COLORS = ["#2E5A6B", "#3F6B8F", "#5C7F6D", "#6E93A8", "#8FAEA6", "#A9BED4"];

const FLOW = [
  { icon: ClipboardCheck, title: "Baca aturan", description: "Pahami durasi, komposisi, dan cara penilaian." },
  { icon: Play, title: "Kerjakan", description: "Jawab 40 soal dengan navigasi nomor dan penanda." },
  { icon: Timer, title: "Kumpulkan", description: "Submit manual atau otomatis saat waktu habis." },
  { icon: Trophy, title: "Evaluasi", description: "Tinjau skor objektif dan nilai rubrik mandiri." },
];

const GUIDE_ITEMS = [
  {
    id: "timer",
    title: "Bagaimana timer 120 menit bekerja?",
    content:
      "Timer dihitung dari timestamp mulai sesi, bukan hitungan mundur di layar. Artinya waktu tetap akurat meskipun Anda me-refresh halaman atau menutup tab sementara.",
  },
  {
    id: "simpan",
    title: "Apakah jawaban tersimpan otomatis?",
    content:
      "Ya. Setiap perubahan jawaban disimpan ke localStorage browser ini. Anda dapat menekan Simpan & keluar lalu melanjutkan sesi yang sama tanpa kehilangan jawaban.",
  },
  {
    id: "rubrik",
    title: "Bagaimana soal uraian dan implementasi dinilai?",
    content:
      "Soal objektif dinilai otomatis. Soal uraian dan implementasi menampilkan solusi acuan serta rubrik, lalu Anda mengisi nilai mandiri 0 sampai poin maksimal. Skor objektif dan skor rubrik ditampilkan terpisah.",
  },
  {
    id: "integritas",
    title: "Apakah soal ini naskah resmi UAS?",
    content:
      "Bukan. Soal bertanda Latihan Adaptasi UAS disusun dari pola konseptual dokumen referensi untuk keperluan latihan. Ini bukan reproduksi naskah ujian resmi.",
  },
  {
    id: "mulai-ulang",
    title: "Bisakah saya mengulang simulasi?",
    content:
      "Bisa. Setelah submit, hasil tersimpan di riwayat Progres. Anda dapat memulai sesi baru kapan saja; sesi lama tetap tersimpan sebagai riwayat.",
  },
];

export default function SimulasiUasPage() {
  const totalPoints = UAS_QUESTIONS.reduce((sum, question) => sum + question.points, 0);
  const autoCount = UAS_QUESTIONS.filter((question) =>
    ["multiple-choice", "predict-output", "find-the-bug", "complete-code"].includes(question.type)
  ).length;

  return (
    <>
      <PageHeader
        eyebrow="Persiapan UAS"
        title="Simulasi UAS Komprehensif Modul 1–8"
        description={UAS_COMPREHENSIVE_BLUEPRINT.subtitle}
      >
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="default">40 soal</Badge>
          <Badge variant="secondary">
            <Timer className="h-3 w-3" aria-hidden="true" /> 120 menit
          </Badge>
          <Badge variant="accent">{totalPoints} poin total</Badge>
          <Badge variant="warm">{autoCount} soal dinilai otomatis</Badge>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <div className="space-y-6">
            <section className="rounded-xl border border-[#E6DDCA] bg-[#FFFCF4] p-5 shadow-[0_1px_2px_rgba(23,33,43,0.03)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-semibold text-[#24343C]">Komposisi Paket</h2>
                <span className="text-xs text-[#6D6656]">
                  {UAS_QUESTIONS.length} soal · {formatDurationMinutes(UAS_SIMULATION_DURATION_SECONDS)}
                </span>
              </div>

              <div className="mt-4 flex h-3 w-full overflow-hidden rounded-full">
                {UAS_COMPREHENSIVE_BLUEPRINT.composition.map((row, index) => (
                  <span
                    key={row.label}
                    className="h-full"
                    style={{
                      width: `${(row.count / UAS_QUESTIONS.length) * 100}%`,
                      backgroundColor: COMPOSITION_COLORS[index % COMPOSITION_COLORS.length],
                    }}
                    title={`${row.label}: ${row.count} soal`}
                  />
                ))}
              </div>

              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {UAS_COMPREHENSIVE_BLUEPRINT.composition.map((row, index) => (
                  <li
                    key={row.label}
                    className="flex items-start gap-2.5 rounded-lg border border-[#EFE7D6] bg-[#F4EEDF] p-3"
                  >
                    <span
                      className="mt-0.5 h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{
                        backgroundColor: COMPOSITION_COLORS[index % COMPOSITION_COLORS.length],
                      }}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#24343C]">
                        {row.label}{" "}
                        <span className="font-mono text-xs text-[#2E5A6B]">{row.count}</span>
                      </p>
                      <p className="text-[11px] text-[#6D6656]">{row.grading}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-[#24343C]">Alur Simulasi</h2>
              <ol className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {FLOW.map((step, index) => (
                  <li
                    key={step.title}
                    className="flex items-start gap-3 rounded-xl border border-[#E6DDCA] bg-[#FFFCF4] p-4"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E9EFE8] text-[#2E5A6B]">
                      <step.icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#24343C]">
                        <span className="mr-1.5 font-mono text-[11px] text-[#9A9280]">
                          0{index + 1}
                        </span>
                        {step.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#6D6656]">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-[#24343C]">Panduan & Aturan</h2>
              <Accordion className="mt-3" items={GUIDE_ITEMS} defaultOpenId="timer" />
            </section>

            <Alert variant="warning">
              <p className="flex items-start gap-2">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#A66A2C]" aria-hidden="true" />
                <span>
                  <strong className="font-semibold">Integritas sumber:</strong>{" "}
                  {UAS_COMPREHENSIVE_BLUEPRINT.integrityNotice}
                </span>
              </p>
            </Alert>

            <Alert variant="info">
              <p className="flex items-start gap-2">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2E5A6B]" aria-hidden="true" />
                <span>{UAS_COMPREHENSIVE_BLUEPRINT.gradingNotice}</span>
              </p>
            </Alert>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-20 lg:self-start">
            <ExamStartButton />

            <div className="rounded-xl border border-[#E6DDCA] bg-[#FFFCF4] p-5">
              <h2 className="flex items-center gap-1.5 text-sm font-semibold text-[#24343C]">
                <ListChecks className="h-4 w-4 text-[#5C7F6D]" aria-hidden="true" /> Checklist Kesiapan
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[#4A5560]">
                {[
                  "Sudah membaca ringkasan Modul 1–8",
                  "Sudah mencoba checkpoint tiap bab",
                  "Sudah berlatih soal per bab",
                  "Siap mengerjakan 120 menit tanpa distraksi",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3F7A5E]" aria-hidden="true" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-col gap-2">
                <Button asChild variant="secondary" size="sm">
                  <Link href="/latihan">Buka Pusat Latihan</Link>
                </Button>
                <Button asChild variant="ghost" size="sm">
                  <Link href="/materi">Baca Materi Modul 1–8</Link>
                </Button>
              </div>
            </div>

            <div className="rounded-xl border border-[#D8D0BE] bg-[#E9EFE8] p-5">
              <h2 className="flex items-center gap-1.5 text-sm font-semibold text-[#24343C]">
                <Clock className="h-4 w-4 text-[#2E5A6B]" aria-hidden="true" /> Ringkasan Waktu
              </h2>
              <dl className="mt-3 space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-[#6D6656]">Total durasi</dt>
                  <dd className="font-medium text-[#24343C]">120 menit</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[#6D6656]">Rata-rata per soal</dt>
                  <dd className="font-medium text-[#24343C]">±3 menit</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[#6D6656]">Soal objektif</dt>
                  <dd className="font-medium text-[#24343C]">{autoCount} soal</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[#6D6656]">Soal rubrik</dt>
                  <dd className="font-medium text-[#24343C]">
                    {UAS_QUESTIONS.length - autoCount} soal
                  </dd>
                </div>
              </dl>
              <p className="mt-3 flex items-start gap-1.5 border-t border-[#D8D0BE] pt-3 text-[11px] leading-relaxed text-[#6D6656]">
                <FileCode2 className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
                Soal implementasi tidak dieksekusi otomatis; evaluasi memakai rubrik.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}