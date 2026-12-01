import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Bug,
  CheckCircle2,
  FileCode2,
  GraduationCap,
  Layers,
  ListChecks,
  Puzzle,
  ShieldCheck,
  Sparkles,
  SquareCode,
  Timer,
  Trophy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ALL_CHAPTERS } from "@/content/chapters";
import { UAS_QUESTIONS } from "@/content/assessments/question-bank";
import { MotionReveal } from "@/components/layout/motion-reveal";

const PROPOSITIONS = [
  {
    icon: BookOpen,
    title: "Rangkuman Modul 1–8",
    description:
      "Materi diringkas dari modul asli PBO dengan penanda jelas antara konten berbasis sumber dan tambahan.",
  },
  {
    icon: SquareCode,
    title: "Contoh Kode & Telusur",
    description:
      "Setiap contoh Java dilengkapi output diharapkan serta langkah pembahasan baris demi baris.",
  },
  {
    icon: ListChecks,
    title: "Checkpoint Interaktif",
    description:
      "Enam jenis latihan: tebak output, cari bug, lengkapi kode, kuis, cocokkan konsep, dan tantangan kode.",
  },
  {
    icon: ShieldCheck,
    title: "Progres Tersimpan Lokal",
    description:
      "Semua progres disimpan di browser Anda dengan dukungan ekspor/impor JSON — tanpa login, tanpa cloud.",
  },
];

const CHECKPOINT_TYPES = [
  { icon: FileCode2, label: "Tebak Output" },
  { icon: Bug, label: "Cari Bug" },
  { icon: Puzzle, label: "Lengkapi Kode" },
  { icon: Sparkles, label: "Kuis Singkat" },
  { icon: Layers, label: "Cocokkan Konsep" },
  { icon: SquareCode, label: "Tantangan Kode" },
];

export default function LandingPage() {
  return (
    <MotionReveal>
      {/* Hero */}
      <section className="border-b border-[#E5EAF0] bg-white">
        <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 sm:py-20">
          <div className="max-w-3xl">
            <div data-reveal className="flex flex-wrap items-center gap-2">
              <Badge variant="default">
                <GraduationCap className="h-3 w-3" aria-hidden="true" /> Pemrograman Berorientasi Objek
              </Badge>
              <Badge variant="accent">Java</Badge>
              <Badge variant="secondary">Frontend-only</Badge>
            </div>
            <h1
              data-reveal
              className="mt-5 text-[2.25rem] font-semibold leading-[1.1] tracking-tight text-[#17212B] sm:text-[3rem]"
            >
              Belajar PBO dan siap UAS dengan cara yang lebih terstruktur
            </h1>
            <p data-reveal className="mt-5 max-w-2xl text-base leading-relaxed text-[#64748B] sm:text-lg">
              PBOVERSE menggabungkan buku rangkuman digital Modul 1–8, latihan interaktif,
              praktik kode Java, dan simulasi UAS 120 menit dalam satu pengalaman belajar yang
              tenang dan fokus.
            </p>
            <div data-reveal className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/materi">
                  <BookOpen className="h-4 w-4" aria-hidden="true" /> Mulai Belajar
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/simulasi-uas">
                  <Timer className="h-4 w-4" aria-hidden="true" /> Simulasi UAS
                </Link>
              </Button>
              <Button asChild size="lg" variant="ghost">
                <Link href="/dashboard">
                  Buka Dashboard <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <p data-reveal className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#94A3B8]">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#34765B]" aria-hidden="true" /> Tanpa
                akun & tanpa API berbayar
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#34765B]" aria-hidden="true" /> Data
                progres hanya di perangkat Anda
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* Learning proposition */}
      <section className="bg-[#F8FAFC]">
        <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6">
          <h2 data-reveal className="text-2xl font-semibold tracking-tight text-[#17212B]">
            Mengapa belajar di PBOVERSE?
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROPOSITIONS.map((item) => (
              <div
                key={item.title}
                data-reveal
                className="rounded-lg border border-[#E5EAF0] bg-white p-5"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[#F1F6FA] text-[#315E8A]">
                  <item.icon className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <h3 className="mt-3.5 text-sm font-semibold text-[#17212B]">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8-module learning path */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 data-reveal className="text-2xl font-semibold tracking-tight text-[#17212B]">
                Jalur Belajar 8 Modul
              </h2>
              <p data-reveal className="mt-2 max-w-2xl text-sm text-[#64748B]">
                Ikuti urutan bab sesuai modul asli, dari dasar Java hingga penanganan kesalahan
                dan Java I/O.
              </p>
            </div>
            <Button asChild variant="ghost" size="sm">
              <Link href="/materi">
                Lihat semua materi <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ALL_CHAPTERS.map((chapter) => (
              <li key={chapter.id} data-reveal>
                <Link
                  href={`/materi/${chapter.slug}`}
                  className="group flex h-full flex-col rounded-lg border border-[#E5EAF0] bg-white p-4 transition-colors hover:border-[#315E8A]"
                >
                  <span className="text-xs font-semibold text-[#315E8A]">
                    Bab {String(chapter.number).padStart(2, "0")}
                  </span>
                  <span className="mt-1.5 text-sm font-semibold leading-snug text-[#17212B] group-hover:text-[#315E8A]">
                    {chapter.title}
                  </span>
                  <span className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#64748B]">
                    {chapter.subtitle}
                  </span>
                  <span className="mt-3 flex items-center gap-1 text-xs text-[#94A3B8]">
                    ±{chapter.estimatedMinutes} menit
                    <ArrowRight
                      className="h-3 w-3 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Interactive learning intro */}
      <section className="border-y border-[#E5EAF0] bg-[#F7F7F4]">
        <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div>
              <h2 data-reveal className="text-2xl font-semibold tracking-tight text-[#17212B]">
                Belajar aktif, bukan sekadar membaca
              </h2>
              <p data-reveal className="mt-3 text-sm leading-relaxed text-[#475569]">
                Di sela materi, Anda akan menemukan checkpoint interaktif dengan umpan balik dan
                pembahasan. Fokusnya bukan menghafal, melainkan memahami cara kerja kode Java dan
                konsep PBO di baliknya.
              </p>
              <div data-reveal className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {CHECKPOINT_TYPES.map((type) => (
                  <span
                    key={type.label}
                    className="flex items-center gap-2 rounded-md border border-[#E5EAF0] bg-white px-3 py-2 text-xs font-medium text-[#17212B]"
                  >
                    <type.icon className="h-3.5 w-3.5 text-[#315E8A]" aria-hidden="true" />
                    {type.label}
                  </span>
                ))}
              </div>
            </div>
            <div data-reveal className="rounded-lg border border-[#E5EAF0] bg-white p-6">
              <h3 className="text-sm font-semibold text-[#17212B]">Alur belajar yang disarankan</h3>
              <ol className="mt-4 space-y-3">
                {[
                  "Baca rangkuman materi tiap bab dan telusuri contoh kode.",
                  "Selesaikan checkpoint interaktif untuk menguji pemahaman.",
                  "Latih soal per bab di Pusat Latihan.",
                  "Uji kesiapan lewat Simulasi UAS 120 menit.",
                ].map((step, index) => (
                  <li key={index} className="flex gap-3 text-sm text-[#334155]">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F1F6FA] text-[11px] font-semibold text-[#315E8A]">
                      {index + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
              <Button asChild variant="secondary" size="sm" className="mt-5">
                <Link href="/praktik-kode">
                  <SquareCode className="h-3.5 w-3.5" aria-hidden="true" /> Coba Praktik Kode
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* UAS preparation */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6">
          <div className="overflow-hidden rounded-xl border border-[#D7E2EE] bg-[#F1F6FA]">
            <div className="grid gap-6 p-6 sm:p-9 lg:grid-cols-[1.4fr_1fr] lg:items-center">
              <div>
                <Badge variant="default">
                  <Trophy className="h-3 w-3" aria-hidden="true" /> Persiapan UAS
                </Badge>
                <h2 data-reveal className="mt-4 text-2xl font-semibold tracking-tight text-[#17212B]">
                  Simulasi UAS gabungan Modul 1–8
                </h2>
                <p data-reveal className="mt-3 max-w-xl text-sm leading-relaxed text-[#475569]">
                  Kerjakan {UAS_QUESTIONS.length} soal dengan durasi 120 menit, navigasi nomor soal,
                  penanda soal, serta analisis penguasaan tiap bab setelah submit. Soal objektif
                  dinilai otomatis; soal uraian dan implementasi dievaluasi berbasis rubrik.
                </p>
                <div data-reveal className="mt-6 flex flex-wrap gap-3">
                  <Button asChild>
                    <Link href="/simulasi-uas/mulai">
                      <Timer className="h-4 w-4" aria-hidden="true" /> Mulai Simulasi
                    </Link>
                  </Button>
                  <Button asChild variant="secondary">
                    <Link href="/simulasi-uas">Lihat Detail Paket</Link>
                  </Button>
                </div>
              </div>
              <div data-reveal className="grid grid-cols-2 gap-3">
                {[
                  { label: "Soal", value: String(UAS_QUESTIONS.length) },
                  { label: "Durasi", value: "120 mnt" },
                  { label: "Modul", value: "1–8" },
                  { label: "Checkpoint", value: "6 jenis" },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-lg border border-[#E5EAF0] bg-white p-4">
                    <p className="text-xl font-semibold text-[#315E8A]">{stat.value}</p>
                    <p className="mt-0.5 text-xs text-[#64748B]">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionReveal>
  );
}
