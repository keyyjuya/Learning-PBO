import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  FileCode2,
  GraduationCap,
  Layers,
  ListChecks,
  Play,
  Puzzle,
  ShieldCheck,
  Sparkles,
  SquareCode,
  Timer,
  Trophy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion } from "@/components/ui/accordion";
import { ALL_CHAPTERS } from "@/content/chapters";
import { ALL_QUESTIONS, UAS_QUESTIONS } from "@/content/assessments/question-bank";
import { UAS_COMPREHENSIVE_BLUEPRINT } from "@/content/assessments/uas-comprehensive";
import { MotionReveal } from "@/components/layout/motion-reveal";
import { ModulePath } from "@/components/home/module-path";
import { CheckpointShowcase } from "@/components/home/checkpoint-showcase";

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

const STEPS = [
  {
    title: "Baca rangkuman",
    description: "Telusuri konsep tiap bab dan contoh kode Java dengan penjelasan.",
  },
  {
    title: "Kerjakan checkpoint",
    description: "Uji pemahaman langsung di sela materi dengan umpan balik.",
  },
  {
    title: "Latih soal per bab",
    description: "Perkuat ingatan lewat bank soal dengan pembahasan lengkap.",
  },
  {
    title: "Simulasi UAS",
    description: "Ukur kesiapan dengan 40 soal dalam 120 menit.",
  },
];

const FAQ_ITEMS = [
  {
    id: "akun",
    title: "Apakah saya perlu membuat akun?",
    content:
      "Tidak. PBOVERSE sepenuhnya frontend-only tanpa autentikasi. Semua progres belajar disimpan di localStorage browser perangkat Anda.",
  },
  {
    id: "kode",
    title: "Apakah kode Java dijalankan di browser?",
    content:
      "Tidak. Editor pada halaman Praktik Kode adalah mode Code Practice untuk menulis dan memprediksi output — bukan runtime Java. Tidak ada hasil kompilasi palsu yang ditampilkan.",
  },
  {
    id: "sumber",
    title: "Dari mana materi dan soal berasal?",
    content:
      "Materi disusun dari delapan modul PBO asli dan diberi penanda berbasis sumber atau tambahan. Soal bertanda Latihan Adaptasi UAS mengacu pada karakteristik dokumen referensi, bukan naskah resmi ujian.",
  },
  {
    id: "penilaian",
    title: "Bagaimana soal uraian dinilai?",
    content:
      "Soal objektif dinilai otomatis. Soal uraian dan implementasi menggunakan solusi acuan serta rubrik untuk evaluasi mandiri, sehingga skor objektif ditampilkan terpisah dari skor rubrik.",
  },
  {
    id: "data",
    title: "Bagaimana cara mencadangkan progres?",
    content:
      "Buka halaman Progres, lalu gunakan Ekspor JSON. Anda dapat memulihkan atau memindahkan data ke perangkat lain melalui Impor JSON yang tervalidasi skema.",
  },
];

const COMPOSITION_COLORS = ["#315E8A", "#3F6B8F", "#4F827D", "#6E93A8", "#8FAEA6", "#A9BED4"];

export default function LandingPage() {
  const totalCheckpoints = ALL_CHAPTERS.reduce(
    (sum, chapter) => sum + chapter.checkpoints.length,
    0
  );
  const totalMinutes = ALL_CHAPTERS.reduce((sum, chapter) => sum + chapter.estimatedMinutes, 0);
  const totalPoints = UAS_QUESTIONS.reduce((sum, question) => sum + question.points, 0);

  return (
    <MotionReveal>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#E5EAF0] bg-white">
        <div className="pointer-events-none absolute inset-0 hero-glow" aria-hidden="true" />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[48%] grid-pattern opacity-70 lg:block"
          style={{
            maskImage: "linear-gradient(to left, black, transparent 70%)",
            WebkitMaskImage: "linear-gradient(to left, black, transparent 70%)",
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-[1280px] px-4 py-14 sm:px-6 sm:py-20">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <div data-reveal className="flex flex-wrap items-center gap-2">
                <Badge variant="default">
                  <GraduationCap className="h-3 w-3" aria-hidden="true" /> Pemrograman Berorientasi Objek
                </Badge>
                <Badge variant="accent">Java</Badge>
                <Badge variant="secondary">Frontend-only</Badge>
              </div>
              <h1
                data-reveal
                className="mt-5 text-[2.35rem] font-semibold leading-[1.08] tracking-tight text-[#17212B] sm:text-[3.25rem]"
              >
                Belajar PBO dan siap UAS dengan cara yang{" "}
                <span className="relative whitespace-nowrap">
                  <span className="relative z-10">lebih terstruktur</span>
                  <span
                    className="absolute inset-x-0 bottom-1.5 z-0 h-2.5 rounded-sm bg-[#DCE9F4]"
                    aria-hidden="true"
                  />
                </span>
              </h1>
              <p
                data-reveal
                className="mt-5 max-w-xl text-base leading-relaxed text-[#64748B] sm:text-lg"
              >
                PBOVERSE menggabungkan rangkuman digital Modul 1–8, latihan interaktif, praktik
                kode Java, dan simulasi UAS 120 menit dalam satu pengalaman belajar yang tenang dan
                fokus.
              </p>
              <div data-reveal className="mt-7 flex flex-wrap gap-2.5">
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
              <p
                data-reveal
                className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#94A3B8]"
              >
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#34765B]" aria-hidden="true" /> Tanpa
                  akun & tanpa API berbayar
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#34765B]" aria-hidden="true" /> Data
                  progres hanya di perangkat Anda
                </span>
              </p>

              <dl
                data-reveal
                className="mt-8 grid max-w-lg grid-cols-2 gap-x-6 gap-y-4 border-t border-[#E5EAF0] pt-5 sm:grid-cols-4"
              >
                {[
                  { value: String(ALL_CHAPTERS.length), label: "Modul" },
                  { value: String(totalCheckpoints), label: "Checkpoint" },
                  { value: String(ALL_QUESTIONS.length), label: "Soal latihan" },
                  { value: "120", label: "Menit UAS" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <dt className="text-xl font-semibold tracking-tight text-[#17212B]">
                      {stat.value}
                    </dt>
                    <dd className="text-xs text-[#64748B]">{stat.label}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Hero visual */}
            <div data-reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div
                className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-[#F1F6FA] via-white to-[#F7F7F4] blur-xl"
                aria-hidden="true"
              />
              <div className="relative rounded-2xl border border-[#E5EAF0] bg-white p-3 shadow-[0_30px_70px_-40px_rgba(23,33,43,0.5)]">
                <div className="flex items-center justify-between gap-2 border-b border-[#EEF2F6] px-1.5 pb-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#E5EAF0]" aria-hidden="true" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#E5EAF0]" aria-hidden="true" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#E5EAF0]" aria-hidden="true" />
                    <span className="ml-2 font-mono text-[11px] text-[#94A3B8]">
                      Mahasiswa.java
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#EFF8F4] px-2 py-0.5 text-[10px] font-medium text-[#34765B]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#34765B]" aria-hidden="true" />
                    progres lokal
                  </span>
                </div>

                <div className="mt-3 overflow-hidden rounded-xl border border-[#1F2A36] bg-[#17212B]">
                  <div className="flex items-center gap-2 border-b border-[#243240] px-3 py-1.5">
                    <span className="font-mono text-[10px] text-[#93A2B3]">Bab 04 · Inheritance</span>
                  </div>
                  <pre className="p-3.5 font-mono text-[11px] leading-[1.8] text-[#E3E9F0]">
                    <code>
                      <span className="text-[#8FB6E0]">public class</span>{" "}
                      <span className="text-[#7FD1C8]">Mahasiswa</span> {"{"}
                      {"\n  "}
                      <span className="text-[#8FB6E0]">private</span>{" "}
                      <span className="text-[#8FB6E0]">String</span> nama;{"\n  "}
                      <span className="text-[#8FB6E0]">private</span>{" "}
                      <span className="text-[#8FB6E0]">int</span> nilai;{"\n\n  "}
                      <span className="text-[#8FB6E0]">public boolean</span>{" "}
                      <span className="text-[#7FD1C8]">lulus</span>() {"{"}
                      {"\n    "}
                      <span className="text-[#8FB6E0]">return</span> nilai {">="}{" "}
                      <span className="text-[#D9A45B]">75</span>;{"\n  }"}
                      {"\n}"}
                    </code>
                  </pre>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2">
                  {[
                    { label: "Checkpoint", value: "21", tone: "text-[#315E8A]" },
                    { label: "Soal", value: String(ALL_QUESTIONS.length), tone: "text-[#4F827D]" },
                    { label: "Poin UAS", value: String(totalPoints), tone: "text-[#A66A2C]" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-lg border border-[#E5EAF0] bg-[#F8FAFC] px-2.5 py-2"
                    >
                      <p className={`text-sm font-semibold ${stat.tone}`}>{stat.value}</p>
                      <p className="text-[10px] text-[#64748B]">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="absolute -bottom-4 -left-2 hidden items-center gap-2 rounded-xl border border-[#D7E2EE] bg-white px-3 py-2 shadow-[0_18px_40px_-24px_rgba(23,33,43,0.45)] sm:flex">
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#F1F6FA] text-[#315E8A]">
                  <ListChecks className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold text-[#17212B]">Checkpoint lulus</p>
                  <p className="text-[10px] text-[#64748B]">Umpan balik instan</p>
                </div>
              </div>
              <div className="absolute -right-2 -top-4 hidden items-center gap-2 rounded-xl border border-[#D4E4E2] bg-white px-3 py-2 shadow-[0_18px_40px_-24px_rgba(23,33,43,0.45)] sm:flex">
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#F0F7F6] text-[#3F6B67]">
                  <Timer className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold text-[#17212B]">UAS 120 menit</p>
                  <p className="text-[10px] text-[#64748B]">Timer akurat</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Learning proposition */}
      <section className="bg-[#F8FAFC]">
        <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 sm:py-16">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#4F827D]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> Mengapa PBOVERSE
              </p>
              <h2
                data-reveal
                className="mt-2 text-2xl font-semibold tracking-tight text-[#17212B]"
              >
                Dirancang untuk belajar yang benar-benar melekat
              </h2>
            </div>
            <p data-reveal className="max-w-md text-sm leading-relaxed text-[#64748B]">
              Bukan sekadar kumpulan PDF. Setiap bagian dirancang agar Anda membaca, mencoba, lalu
              mengukur pemahaman.
            </p>
          </div>
          <div className="mt-8 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {PROPOSITIONS.map((item, index) => (
              <div
                key={item.title}
                data-reveal
                className="card-lift group relative overflow-hidden rounded-xl border border-[#E5EAF0] bg-white p-5 hover:border-[#9DB8D2]"
              >
                <span className="absolute right-4 top-4 font-mono text-[11px] text-[#D5DDE7]">
                  0{index + 1}
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F1F6FA] text-[#315E8A] transition-colors group-hover:bg-[#315E8A] group-hover:text-white">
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

      {/* Module path */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 sm:py-16">
          <div data-reveal>
            <ModulePath />
          </div>
        </div>
      </section>

      {/* Checkpoint showcase */}
      <section className="border-y border-[#E5EAF0] bg-[#F7F7F4]">
        <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 sm:py-16">
          <div data-reveal>
            <CheckpointShowcase />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 sm:py-16">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div>
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#4F827D]">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" /> Alur Belajar
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#17212B]">
                Empat langkah menuju siap UAS
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                Ikuti alur ini secara berurutan, atau lompat langsung ke bagian yang paling Anda
                butuhkan. Progres setiap langkah tersimpan otomatis.
              </p>
              <Button asChild variant="secondary" size="sm" className="mt-5">
                <Link href="/praktik-kode">
                  <SquareCode className="h-3.5 w-3.5" aria-hidden="true" /> Coba Praktik Kode
                </Link>
              </Button>
            </div>
            <ol className="relative space-y-3 border-l border-[#E5EAF0] pl-6">
              {STEPS.map((step, index) => (
                <li key={step.title} data-reveal className="relative">
                  <span className="absolute -left-[2.15rem] flex h-7 w-7 items-center justify-center rounded-full border border-[#D7E2EE] bg-white text-[11px] font-semibold text-[#315E8A]">
                    {index + 1}
                  </span>
                  <div className="rounded-xl border border-[#E5EAF0] bg-white p-4 transition-colors hover:border-[#CBD5E1]">
                    <h3 className="text-sm font-semibold text-[#17212B]">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#64748B]">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* UAS preparation */}
      <section className="bg-[#F8FAFC]">
        <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 sm:py-16">
          <div
            data-reveal
            className="overflow-hidden rounded-2xl border border-[#D7E2EE] bg-white shadow-[0_30px_80px_-60px_rgba(23,33,43,0.5)]"
          >
            <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-[1.25fr_1fr] lg:items-center">
              <div>
                <Badge variant="default">
                  <Trophy className="h-3 w-3" aria-hidden="true" /> Persiapan UAS
                </Badge>
                <h2 className="mt-4 text-2xl font-semibold tracking-tight text-[#17212B]">
                  Simulasi UAS gabungan Modul 1–8
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#475569]">
                  Kerjakan {UAS_QUESTIONS.length} soal dalam 120 menit dengan navigasi nomor,
                  penanda soal, serta analisis penguasaan tiap bab setelah submit. Soal objektif
                  dinilai otomatis; soal uraian dan implementasi dievaluasi berbasis rubrik.
                </p>

                <div className="mt-5">
                  <div className="flex h-2.5 w-full overflow-hidden rounded-full">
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
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
                    {UAS_COMPREHENSIVE_BLUEPRINT.composition.map((row, index) => (
                      <span
                        key={row.label}
                        className="inline-flex items-center gap-1.5 text-[11px] text-[#64748B]"
                      >
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{
                            backgroundColor: COMPOSITION_COLORS[index % COMPOSITION_COLORS.length],
                          }}
                          aria-hidden="true"
                        />
                        {row.label} · {row.count}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5">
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

              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: ListChecks, label: "Soal", value: String(UAS_QUESTIONS.length) },
                  { icon: Timer, label: "Durasi", value: "120 mnt" },
                  { icon: Layers, label: "Modul", value: "1–8" },
                  { icon: ClipboardCheck, label: "Jenis soal", value: "6 jenis" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] p-4"
                  >
                    <stat.icon className="h-4 w-4 text-[#315E8A]" aria-hidden="true" />
                    <p className="mt-2 text-xl font-semibold text-[#17212B]">{stat.value}</p>
                    <p className="text-xs text-[#64748B]">{stat.label}</p>
                  </div>
                ))}
                <div className="col-span-2 rounded-xl border border-[#E5EAF0] bg-white p-4">
                  <p className="flex items-center gap-1.5 text-xs font-medium text-[#17212B]">
                    <FileCode2 className="h-3.5 w-3.5 text-[#4F827D]" aria-hidden="true" />{" "}
                    {totalPoints} poin total
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                    Skor objektif dan rubrik mandiri ditampilkan terpisah agar transparan.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 sm:py-16">
          <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#4F827D]">
                <Puzzle className="h-3.5 w-3.5" aria-hidden="true" /> Pertanyaan Umum
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#17212B]">
                Hal yang sering ditanyakan
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                Belum menemukan jawabannya? Buka halaman Tentang untuk penjelasan lengkap mengenai
                sumber konten, privasi, dan penilaian.
              </p>
              <Button asChild variant="ghost" size="sm" className="mt-4">
                <Link href="/tentang">
                  Baca selengkapnya <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <Accordion items={FAQ_ITEMS} defaultOpenId="akun" />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-[#E5EAF0] bg-[#F7F7F4]">
        <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 sm:py-16">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#E5EAF0] bg-white p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#4F827D]">
                <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" /> Siap mulai?
              </p>
              <h2 className="mt-2 text-xl font-semibold tracking-tight text-[#17212B] sm:text-2xl">
                Bangun pemahaman PBO satu bab setiap hari.
              </h2>
              <p className="mt-1.5 text-sm text-[#64748B]">
                ±{totalMinutes} menit materi terstruktur, {totalCheckpoints} checkpoint, dan{" "}
                {ALL_QUESTIONS.length} soal latihan.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Button asChild size="lg">
                <Link href="/materi">
                  <Play className="h-4 w-4" aria-hidden="true" /> Mulai Belajar
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/dashboard">Lihat Dashboard</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </MotionReveal>
  );
}