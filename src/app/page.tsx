import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  GraduationCap,
  ListChecks,
  Play,
  Sparkles,
  Timer,
  Trophy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ALL_CHAPTERS } from "@/content/chapters";
import { ALL_QUESTIONS, UAS_QUESTIONS } from "@/content/assessments/question-bank";
import { MotionReveal } from "@/components/layout/motion-reveal";
import { ModulePath } from "@/components/home/module-path";
import { CodeDemo } from "@/components/home/code-demo";
import { SampleQuestion } from "@/components/home/sample-question";
import { CodeBlock } from "@/components/code/code-block";

const HERO_CODE = `public class Mahasiswa {
    private String nama;
    private int nilai;

    public boolean lulus() {
        return nilai >= 75;
    }
}`;

const PRACTICE_POINTS = [
  "Tebak output, cari bug, dan lengkapi kode.",
  "Pembahasan singkat muncul setelah menjawab.",
  "Progres tersimpan otomatis di browser.",
];

export default function LandingPage() {
  const totalCheckpoints = ALL_CHAPTERS.reduce(
    (sum, chapter) => sum + chapter.checkpoints.length,
    0
  );
  const totalPoints = UAS_QUESTIONS.reduce((sum, question) => sum + question.points, 0);
  const sampleQuestion =
    ALL_QUESTIONS.find((question) => question.type === "multiple-choice" && question.options) ??
    ALL_QUESTIONS[0];

  return (
    <MotionReveal>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#E6DDCA]">
        <div className="pointer-events-none absolute inset-0 hero-glow" aria-hidden="true" />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[48%] grid-pattern opacity-60 lg:block"
          style={{
            maskImage: "linear-gradient(to left, black, transparent 72%)",
            WebkitMaskImage: "linear-gradient(to left, black, transparent 72%)",
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-[1280px] px-4 py-12 sm:px-6 sm:py-16">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <div data-reveal className="flex flex-wrap items-center gap-2">
                <Badge variant="default">
                  <GraduationCap className="h-3 w-3" aria-hidden="true" /> PBO
                </Badge>
                <Badge variant="accent">Java</Badge>
                <Badge variant="warm">Modul 1–8</Badge>
              </div>
              <h1
                data-reveal
                className="mt-4 text-[2.15rem] font-semibold leading-[1.1] tracking-tight text-[#24343C] sm:text-[3rem]"
              >
                Belajar PBO lewat{" "}
                <span className="marker whitespace-nowrap px-0.5">kode dan soal</span>.
              </h1>
              <p
                data-reveal
                className="mt-4 max-w-lg text-[15px] leading-relaxed text-[#6D6656] sm:text-base"
              >
                Satu buku interaktif: rangkuman singkat, demo Java, dan latihan yang bisa langsung
                dicoba — tanpa akun.
              </p>
              <div data-reveal className="mt-6 flex flex-wrap gap-2.5">
                <Button asChild size="lg">
                  <Link href="/materi">
                    <BookOpen className="h-4 w-4" aria-hidden="true" /> Mulai dari Bab 1
                  </Link>
                </Button>
                <Button asChild size="lg" variant="secondary">
                  <Link href="/latihan">
                    <ListChecks className="h-4 w-4" aria-hidden="true" /> Kerjakan Soal
                  </Link>
                </Button>
                <Button asChild size="lg" variant="ghost">
                  <Link href="/simulasi-uas">
                    <Timer className="h-4 w-4" aria-hidden="true" /> Simulasi UAS
                  </Link>
                </Button>
              </div>

              <dl
                data-reveal
                className="mt-8 grid max-w-lg grid-cols-2 gap-x-6 gap-y-4 border-t border-[#E6DDCA] pt-5 sm:grid-cols-4"
              >
                {[
                  { value: String(ALL_CHAPTERS.length), label: "Modul" },
                  { value: String(totalCheckpoints), label: "Checkpoint" },
                  { value: String(ALL_QUESTIONS.length), label: "Soal" },
                  { value: "120", label: "Menit UAS" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <dt className="text-xl font-semibold tracking-tight text-[#24343C]">
                      {stat.value}
                    </dt>
                    <dd className="text-xs text-[#6D6656]">{stat.label}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Hero board visual */}
            <div data-reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div
                className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-[#E9EFE8] via-[#FFFCF4] to-[#F4EEDF] blur-xl"
                aria-hidden="true"
              />
              <div className="board-card relative -rotate-1 p-3">
                <div className="flex items-center justify-between gap-2 px-1 pb-2.5">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#CBBFA8]" aria-hidden="true" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#CBBFA8]" aria-hidden="true" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#CBBFA8]" aria-hidden="true" />
                    <span className="ml-2 font-mono text-[11px] text-[#9A9280]">Mahasiswa.java</span>
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#EFF8F4] px-2 py-0.5 text-[10px] font-medium text-[#3F7A5E]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#3F7A5E]" aria-hidden="true" />
                    fokus praktik
                  </span>
                </div>

                <CodeBlock code={HERO_CODE} title="Mahasiswa.java" maxHeight={220} />

                <div className="mt-3 grid grid-cols-3 gap-2">
                  {[
                    { label: "Checkpoint", value: String(totalCheckpoints), tone: "text-[#2E5A6B]" },
                    { label: "Soal", value: String(ALL_QUESTIONS.length), tone: "text-[#5C7F6D]" },
                    { label: "Poin UAS", value: String(totalPoints), tone: "text-[#A66A2C]" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-lg border border-[#E6DDCA] bg-[#F4EEDF] px-2.5 py-2"
                    >
                      <p className={`text-sm font-semibold ${stat.tone}`}>{stat.value}</p>
                      <p className="text-[10px] text-[#6D6656]">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="tape absolute -top-3 left-10 h-5 w-20 -rotate-6 rounded-[2px]" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="bg-[#FFFCF4]/55">
        <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 sm:py-14">
          <div data-reveal>
            <ModulePath />
          </div>
        </div>
      </section>

      {/* Code demo */}
      <section className="border-y border-[#E6DDCA] bg-[#F4EEDF]/55">
        <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 sm:py-14">
          <div data-reveal>
            <CodeDemo />
          </div>
        </div>
      </section>

      {/* Practice focus */}
      <section className="bg-[#FFFCF4]/55">
        <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 sm:py-14">
          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div data-reveal>
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#5C7F6D]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> Latihan
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#24343C]">
                Pahami lewat soal, bukan hafalan
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#6D6656]">
                Setiap soal punya pembahasan singkat. Fokus ke cara berpikir, bukan menghafal
                definisi.
              </p>
              <ul className="mt-5 space-y-2.5">
                {PRACTICE_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-[#4A5560]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3F7A5E]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <Button asChild variant="secondary" size="sm" className="mt-5">
                <Link href="/latihan">
                  Buka Pusat Latihan <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </Button>
            </div>

            <div data-reveal>
              <SampleQuestion question={sampleQuestion} />
            </div>
          </div>
        </div>
      </section>

      {/* UAS */}
      <section className="border-t border-[#E6DDCA] bg-[#F4EEDF]/55">
        <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 sm:py-14">
          <div
            data-reveal
            className="board-card grid gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center"
          >
            <div>
              <Badge variant="warning">
                <Trophy className="h-3 w-3" aria-hidden="true" /> Persiapan UAS
              </Badge>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#24343C]">
                Simulasi UAS: {UAS_QUESTIONS.length} soal · 120 menit
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#6D6656]">
                Timer, penanda soal, dan analisis per bab. Skor objektif dan rubrik ditampilkan
                terpisah agar transparan.
              </p>
              <p className="mt-3 flex items-center gap-3 text-xs text-[#9A9280]">
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" /> 120 menit
                </span>
                <span className="flex items-center gap-1">
                  <ListChecks className="h-3.5 w-3.5" aria-hidden="true" /> {totalPoints} poin
                </span>
                <span className="flex items-center gap-1">
                  <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" /> Modul 1–8
                </span>
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Button asChild size="lg">
                <Link href="/simulasi-uas/mulai">
                  <Play className="h-4 w-4" aria-hidden="true" /> Mulai Simulasi
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/simulasi-uas">Lihat Detail</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </MotionReveal>
  );
}