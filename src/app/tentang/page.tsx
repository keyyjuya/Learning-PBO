import type { Metadata } from "next";
import Link from "next/link";
import {
  BookOpen,
  Database,
  GraduationCap,
  Layers,
  Scale,
  ShieldCheck,
  Sparkles,
  Timer,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion } from "@/components/ui/accordion";
import { PageHeader } from "@/components/layout/page-header";
import { ALL_CHAPTERS } from "@/content/chapters";
import { ALL_QUESTIONS } from "@/content/assessments/question-bank";

export const metadata: Metadata = {
  title: "Tentang",
  description:
    "Tentang PBOVERSE, sumber materi, integritas konten, arsitektur frontend-only, dan kebijakan data lokal.",
};

const TECH_STACK = [
  "Next.js 16",
  "React 19",
  "TypeScript",
  "Tailwind CSS 4",
  "Radix UI",
  "Anime.js 4",
  "Monaco Editor",
  "Zustand",
  "Zod",
];

const FAQ_ITEMS = [
  {
    id: "sumber",
    title: "Bagaimana penanda sumber konten bekerja?",
    content:
      "Setiap bagian materi diberi label Berbasis sumber atau Tambahan. Label Berbasis sumber berarti isi dirangkum dari modul PBO asli, sedangkan Tambahan menandai penguatan konsep atau contoh pelengkap yang bukan bagian dari modul.",
  },
  {
    id: "soal",
    title: "Apa arti label Latihan Adaptasi UAS?",
    content:
      "Soal dengan label tersebut disusun dengan mengacu pada karakteristik soal dokumen referensi UAS PBO 2025/2026. Soal bukan naskah resmi ujian dan tidak diklaim sebagai reproduksi soal resmi.",
  },
  {
    id: "runtime",
    title: "Mengapa tidak ada tombol Run Java?",
    content:
      "PBOVERSE adalah aplikasi frontend-only tanpa backend. Menjalankan Java membutuhkan kompilator dan runtime di server. Karena itu halaman Praktik Kode menampilkan mode Code Practice dengan output diharapkan, bukan hasil kompilasi palsu.",
  },
  {
    id: "privasidata",
    title: "Apakah data saya dikirim ke server?",
    content:
      "Tidak. Seluruh progres, jawaban, bookmark, dan preferensi disimpan di localStorage browser perangkat Anda. Ekspor/impor JSON tersedia untuk mencadangkan atau memindahkan data secara manual.",
  },
];

export default function TentangPage() {
  return (
    <>
      <PageHeader
        eyebrow="Tentang"
        title="PBOVERSE — Interactive PBO Learning Platform"
        description="Platform belajar Pemrograman Berorientasi Objek berbasis Java yang menggabungkan rangkuman Modul 1–8, latihan interaktif, praktik kode, dan simulasi UAS."
      >
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="default">{ALL_CHAPTERS.length} modul</Badge>
          <Badge variant="secondary">{ALL_QUESTIONS.length} soal latihan</Badge>
          <Badge variant="accent">6 jenis checkpoint</Badge>
          <Badge variant="warm">Frontend-only</Badge>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-8">
            <section className="rounded-xl border border-[#E6DDCA] bg-[#FFFCF4] p-5 sm:p-6">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-[#24343C]">
                <GraduationCap className="h-5 w-5 text-[#2E5A6B]" aria-hidden="true" /> Tujuan
                Platform
              </h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#4A5560]">
                <p>
                  PBOVERSE membantu praktikan dan mahasiswa memahami kembali materi PBO Modul 1–8
                  sekaligus mempersiapkan UAS. Alih-alih hanya membaca ulang PDF, Anda dapat
                  menelusuri contoh kode, mengerjakan checkpoint, berlatih soal per bab, dan
                  mengukur kesiapan melalui simulasi 120 menit.
                </p>
                <p>
                  Platform ini menyediakan {ALL_CHAPTERS.length} bab, {ALL_QUESTIONS.length} soal
                  latihan dari seluruh modul, serta enam jenis checkpoint interaktif. Semuanya
                  berjalan tanpa backend, autentikasi, atau API berbayar.
                </p>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { label: "Modul", value: String(ALL_CHAPTERS.length) },
                  { label: "Soal", value: String(ALL_QUESTIONS.length) },
                  { label: "Checkpoint", value: "6 jenis" },
                  { label: "Durasi UAS", value: "120 mnt" },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-lg bg-[#F4EEDF] p-3">
                    <p className="text-lg font-semibold text-[#2E5A6B]">{stat.value}</p>
                    <p className="text-xs text-[#6D6656]">{stat.label}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-xl border border-[#E6DDCA] bg-[#FFFCF4] p-5 sm:p-6">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-[#24343C]">
                <ShieldCheck className="h-5 w-5 text-[#3F7A5E]" aria-hidden="true" /> Integritas
                Konten
              </h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#4A5560]">
                <p>
                  Materi pembelajaran disusun dari delapan modul PBO asli. Setiap bagian diberi
                  penanda <Badge variant="success">Berbasis sumber</Badge> atau{" "}
                  <Badge variant="warm">Tambahan</Badge>. Konten tambahan tidak diklaim sebagai
                  bagian dari modul.
                </p>
                <p>
                  Soal bertanda <Badge variant="accent">Latihan Adaptasi UAS</Badge> disusun dengan
                  mengacu pada karakteristik soal dokumen referensi UAS PBO 2025/2026 untuk
                  keperluan latihan. Soal tersebut bukan naskah soal resmi ujian.
                </p>
                <p>
                  PBOVERSE tidak menampilkan hasil kompilasi Java palsu. Editor pada halaman{" "}
                  <Link href="/praktik-kode" className="font-medium text-[#2E5A6B] underline underline-offset-2">
                    Praktik Kode
                  </Link>{" "}
                  adalah mode latihan menulis kode, bukan runtime Java.
                </p>
              </div>
            </section>

            <section className="rounded-xl border border-[#E6DDCA] bg-[#FFFCF4] p-5 sm:p-6">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-[#24343C]">
                <Database className="h-5 w-5 text-[#5C7F6D]" aria-hidden="true" /> Data & Privasi
              </h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#4A5560]">
                <p>
                  Semua progres — bab selesai, checkpoint, latihan, bookmark, riwayat simulasi, dan
                  preferensi — disimpan di{" "}
                  <code className="rounded border border-[#E6DDCA] bg-[#F4EEDF] px-1 py-0.5 font-mono text-xs">
                    localStorage
                  </code>{" "}
                  browser Anda. Tidak ada data yang dikirim ke server, karena aplikasi ini
                  frontend-only.
                </p>
                <p>
                  Konsekuensinya: progres tidak otomatis berpindah antarperangkat, dan menghapus
                  data situs di browser akan menghapus progres. Gunakan fitur ekspor/impor JSON di
                  halaman{" "}
                  <Link href="/progres" className="font-medium text-[#2E5A6B] underline underline-offset-2">
                    Progres
                  </Link>{" "}
                  untuk mencadangkan data.
                </p>
              </div>
            </section>

            <section className="rounded-xl border border-[#E6DDCA] bg-[#FFFCF4] p-5 sm:p-6">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-[#24343C]">
                <Scale className="h-5 w-5 text-[#A66A2C]" aria-hidden="true" /> Catatan Penilaian
              </h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#4A5560]">
                <p>
                  Soal objektif (pilihan ganda, prediksi output, debugging, dan lengkapi kode)
                  dinilai otomatis. Soal uraian dan implementasi kode tidak diklaim dinilai
                  otomatis; keduanya menggunakan rubrik dan solusi acuan untuk evaluasi mandiri.
                </p>
                <p>
                  Skor simulasi menampilkan persentase objektif secara terpisah dari skor rubrik
                  mandiri agar tidak menimbulkan kesan penilaian yang tidak akurat.
                </p>
              </div>
            </section>

            <section className="rounded-xl border border-[#E6DDCA] bg-[#FFFCF4] p-5 sm:p-6">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-[#24343C]">
                <Wrench className="h-5 w-5 text-[#2E5A6B]" aria-hidden="true" /> Teknologi
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5560]">
                Dibangun sebagai aplikasi statis/SSG tanpa backend. Berikut tumpukan teknologi
                utama:
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {TECH_STACK.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#E6DDCA] bg-[#F4EEDF] px-2.5 py-1 text-xs font-medium text-[#4A5560]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            <section>
              <h2 className="flex items-center gap-2 text-lg font-semibold text-[#24343C]">
                <Sparkles className="h-5 w-5 text-[#5C7F6D]" aria-hidden="true" /> Pertanyaan Umum
              </h2>
              <Accordion className="mt-3" items={FAQ_ITEMS} defaultOpenId="sumber" />
            </section>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-20 lg:self-start">
            <div className="rounded-xl border border-[#E6DDCA] bg-[#FFFCF4] p-5">
              <h2 className="flex items-center gap-2 text-sm font-semibold text-[#24343C]">
                <Layers className="h-4 w-4 text-[#2E5A6B]" aria-hidden="true" /> Ringkasan
              </h2>
              <dl className="mt-3 space-y-2 text-sm">
                {[
                  ["Bab", `${ALL_CHAPTERS.length} modul`],
                  ["Soal latihan", `${ALL_QUESTIONS.length} soal`],
                  ["Checkpoint", "6 jenis interaktif"],
                  ["Simulasi UAS", "40 soal / 120 menit"],
                  ["Arsitektur", "Frontend-only"],
                  ["Penyimpanan", "localStorage + JSON"],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between gap-2">
                    <dt className="text-[#6D6656]">{label}</dt>
                    <dd className="font-medium text-[#24343C]">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rounded-xl border border-[#E6DDCA] bg-[#F4EEDF] p-5">
              <h2 className="flex items-center gap-2 text-sm font-semibold text-[#24343C]">
                <BookOpen className="h-4 w-4 text-[#2E5A6B]" aria-hidden="true" /> Mulai dari mana?
              </h2>
              <ol className="mt-3 space-y-2 text-sm text-[#4A5560]">
                {[
                  "Baca ringkasan tiap modul.",
                  "Selesaikan checkpoint interaktif.",
                  "Latih soal per bab.",
                  "Uji kesiapan lewat simulasi UAS.",
                ].map((step, index) => (
                  <li key={step} className="flex gap-2">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FFFCF4] text-[11px] font-semibold text-[#2E5A6B]">
                      {index + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-4 flex flex-col gap-2">
                <Button asChild size="sm">
                  <Link href="/materi">Mulai Belajar</Link>
                </Button>
                <Button asChild size="sm" variant="secondary">
                  <Link href="/simulasi-uas">
                    <Timer className="h-3.5 w-3.5" aria-hidden="true" /> Simulasi UAS
                  </Link>
                </Button>
              </div>
            </div>

            <div className="rounded-xl border border-[#D8D0BE] bg-[#E9EFE8] p-5">
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#2E5A6B]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> Prinsip
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5560]">
                White-first, tenang, dan fokus pada materi. Animasi dipakai seperlunya dan
                menghormati preferensi reduced-motion.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}