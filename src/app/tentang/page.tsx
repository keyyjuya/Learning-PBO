import type { Metadata } from "next";
import Link from "next/link";
import {
  BookOpen,
  Database,
  GraduationCap,
  Scale,
  ShieldCheck,
  Sparkles,
  Timer,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/layout/page-header";
import { ALL_CHAPTERS } from "@/content/chapters";
import { ALL_QUESTIONS } from "@/content/assessments/question-bank";

export const metadata: Metadata = {
  title: "Tentang",
  description:
    "Tentang PBOVERSE, sumber materi, integritas konten, arsitektur frontend-only, dan kebijakan data lokal.",
};

export default function TentangPage() {
  return (
    <>
      <PageHeader
        eyebrow="Tentang"
        title="PBOVERSE — Interactive PBO Learning Platform"
        description="Platform belajar Pemrograman Berorientasi Objek berbasis Java yang menggabungkan rangkuman Modul 1–8, latihan interaktif, praktik kode, dan simulasi UAS."
      />

      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-8">
            <section>
              <h2 className="flex items-center gap-2 text-lg font-semibold text-[#17212B]">
                <GraduationCap className="h-5 w-5 text-[#315E8A]" aria-hidden="true" /> Tujuan
                Platform
              </h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#475569]">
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
            </section>

            <section>
              <h2 className="flex items-center gap-2 text-lg font-semibold text-[#17212B]">
                <ShieldCheck className="h-5 w-5 text-[#34765B]" aria-hidden="true" /> Integritas
                Konten
              </h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#475569]">
                <p>
                  Materi pembelajaran disusun dari delapan modul PBO asli. Setiap bagian diberi
                  penanda <Badge variant="success">Berbasis sumber</Badge> atau{" "}
                  <Badge variant="warm">Tambahan</Badge>. Konten tambahan (misalnya penguatan
                  konsep atau contoh pelengkap) tidak diklaim sebagai bagian dari modul.
                </p>
                <p>
                  Soal bertanda <Badge variant="accent">Latihan Adaptasi UAS</Badge> disusun dengan
                  mengacu pada karakteristik soal dokumen referensi UAS PBO 2025/2026 untuk
                  keperluan latihan. Soal tersebut bukan naskah soal resmi ujian.
                </p>
                <p>
                  PBOVERSE tidak menampilkan hasil kompilasi Java palsu. Editor pada halaman{" "}
                  <Link href="/praktik-kode" className="text-[#315E8A] underline">
                    Praktik Kode
                  </Link>{" "}
                  adalah mode latihan menulis kode, bukan runtime Java.
                </p>
              </div>
            </section>

            <section>
              <h2 className="flex items-center gap-2 text-lg font-semibold text-[#17212B]">
                <Database className="h-5 w-5 text-[#4F827D]" aria-hidden="true" /> Data & Privasi
              </h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#475569]">
                <p>
                  Semua progres — bab selesai, checkpoint, latihan, bookmark, riwayat simulasi, dan
                  preferensi — disimpan di <code className="rounded border border-[#E5EAF0] bg-[#F8FAFC] px-1 py-0.5 font-mono text-xs">localStorage</code>{" "}
                  browser Anda. Tidak ada data yang dikirim ke server, karena aplikasi ini
                  frontend-only.
                </p>
                <p>
                  Konsekuensinya: progres tidak otomatis berpindah antarperangkat, dan menghapus
                  data situs di browser akan menghapus progres. Gunakan fitur ekspor/impor JSON di
                  halaman{" "}
                  <Link href="/progres" className="text-[#315E8A] underline">
                    Progres
                  </Link>{" "}
                  untuk mencadangkan data.
                </p>
              </div>
            </section>

            <section>
              <h2 className="flex items-center gap-2 text-lg font-semibold text-[#17212B]">
                <Scale className="h-5 w-5 text-[#A66A2C]" aria-hidden="true" /> Catatan Penilaian
              </h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#475569]">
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
          </div>

          <aside className="space-y-4 lg:sticky lg:top-20 lg:self-start">
            <div className="rounded-lg border border-[#E5EAF0] bg-white p-5">
              <h2 className="flex items-center gap-2 text-sm font-semibold text-[#17212B]">
                <Sparkles className="h-4 w-4 text-[#315E8A]" aria-hidden="true" /> Ringkasan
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
                    <dt className="text-[#64748B]">{label}</dt>
                    <dd className="font-medium text-[#17212B]">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rounded-lg border border-[#E5EAF0] bg-[#F8FAFC] p-5">
              <h2 className="flex items-center gap-2 text-sm font-semibold text-[#17212B]">
                <BookOpen className="h-4 w-4 text-[#315E8A]" aria-hidden="true" /> Mulai dari mana?
              </h2>
              <ol className="mt-3 space-y-2 text-sm text-[#475569]">
                <li>1. Baca ringkasan tiap modul.</li>
                <li>2. Selesaikan checkpoint interaktif.</li>
                <li>3. Latih soal per bab.</li>
                <li>4. Uji kesiapan lewat simulasi UAS.</li>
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
          </aside>
        </div>
      </div>
    </>
  );
}