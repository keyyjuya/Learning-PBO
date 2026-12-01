"use client";

import Link from "next/link";
import {
  ArrowRight,
  Bug,
  CheckCircle2,
  FileCode2,
  Layers,
  Puzzle,
  Sparkles,
  SquareCode,
  XCircle,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

function MiniCode({ children }: { children: React.ReactNode }) {
  return (
    <pre className="overflow-x-auto rounded-lg border border-[#1F2A36] bg-[#17212B] p-3 font-mono text-[11px] leading-[1.75] text-[#E3E9F0]">
      {children}
    </pre>
  );
}

function PreviewCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-[#E6DDCA] bg-[#FFFCF4] p-4 shadow-[0_1px_2px_rgba(23,33,43,0.03)]">
      {children}
    </div>
  );
}

const TYPES = [
  {
    id: "predict-output",
    label: "Tebak Output",
    icon: FileCode2,
    title: "Prediksi output program",
    description:
      "Baca alur eksekusi, lalu tentukan output eksak. Cocok untuk menguji pemahaman operator, loop, dan urutan statement.",
    preview: (
      <PreviewCard>
        <p className="text-xs font-medium text-[#24343C]">Apa output program berikut?</p>
        <div className="mt-2">
          <MiniCode>
            <span className="text-[#8FB6E0]">int</span> x = <span className="text-[#D9A45B]">5</span>;{"\n"}
            <span className="text-[#7FD1C8]">System</span>.out.println(x++);{"\n"}
            <span className="text-[#7FD1C8]">System</span>.out.println(x);
          </MiniCode>
        </div>
        <div className="mt-2 space-y-1.5">
          {["5 lalu 5", "5 lalu 6", "6 lalu 6"].map((option, index) => (
            <div
              key={option}
              className={cn(
                "flex items-center gap-2 rounded-md border px-2.5 py-1.5 text-xs",
                index === 1
                  ? "border-[#CBE3D8] bg-[#EFF8F4] text-[#1F4A38]"
                  : "border-[#E6DDCA] text-[#6D6656]"
              )}
            >
              {index === 1 ? (
                <CheckCircle2 className="h-3.5 w-3.5 text-[#3F7A5E]" aria-hidden="true" />
              ) : (
                <XCircle className="h-3.5 w-3.5 text-[#CBBFA8]" aria-hidden="true" />
              )}
              <span className="font-mono">{option}</span>
            </div>
          ))}
        </div>
      </PreviewCard>
    ),
  },
  {
    id: "find-the-bug",
    label: "Cari Bug",
    icon: Bug,
    title: "Temukan kesalahan logika",
    description:
      "Telusuri kode yang tampak benar, temukan baris bermasalah, lalu pelajari perbaikannya.",
    preview: (
      <PreviewCard>
        <p className="text-xs font-medium text-[#24343C]">Baris mana yang menyebabkan error?</p>
        <div className="mt-2">
          <MiniCode>
            <span className="text-[#8FB6E0]">class</span> Akun {"{"}\n
            {"  "}<span className="text-[#8FB6E0]">private</span>{" "}
            <span className="text-[#8FB6E0]">int</span> saldo;{"\n"}
            {"  "}<span className="text-[#8FB6E0]">void</span> setSaldo(
            <span className="text-[#8FB6E0]">int</span> s) {"{"}\n
            {"    "}<span className="text-[#C7D2DE]">saldo = s;</span>
            {"\n  }"}\n{"}"}
          </MiniCode>
        </div>
        <div className="mt-2 rounded-md border border-[#ECD9C4] bg-[#FDF7F0] px-2.5 py-2 text-xs text-[#7A4E1E]">
          <strong className="font-semibold">Petunjuk:</strong> periksa access modifier pada field.
        </div>
      </PreviewCard>
    ),
  },
  {
    id: "complete-code",
    label: "Lengkapi Kode",
    icon: Puzzle,
    title: "Isi bagian kode yang kosong",
    description:
      "Lengkapi potongan kode dengan sintaks Java yang tepat. Jawaban dinormalisasi agar toleran terhadap spasi.",
    preview: (
      <PreviewCard>
        <p className="text-xs font-medium text-[#24343C]">Lengkapi perulangan berikut.</p>
        <div className="mt-2">
          <MiniCode>
            <span className="text-[#8FB6E0]">for</span> (<span className="text-[#8FB6E0]">int</span> i ={" "}
            <span className="text-[#D9A45B]">0</span>; i {"<"}{" "}
            <span className="rounded border border-dashed border-[#7FD1C8] px-1.5 text-[#7FD1C8]">
              ___
            </span>
            ; i++) {"{"}
            {"\n  "}total += data[i];{"\n"}
            {"}"}
          </MiniCode>
        </div>
        <div className="mt-2 flex items-center gap-2 rounded-md border border-[#D8D0BE] bg-[#E9EFE8] px-2.5 py-2 text-xs text-[#2E5A6B]">
          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
          Jawaban benar: <span className="font-mono">data.length</span>
        </div>
      </PreviewCard>
    ),
  },
  {
    id: "quick-quiz",
    label: "Kuis Singkat",
    icon: Sparkles,
    title: "Kuis konsep cepat",
    description:
      "Uji pemahaman definisi dan prinsip PBO dengan umpan balik instan dan penjelasan singkat.",
    preview: (
      <PreviewCard>
        <p className="text-xs font-medium text-[#24343C]">
          Manakah yang paling tepat menggambarkan enkapsulasi?
        </p>
        <div className="mt-2 space-y-1.5">
          {[
            "Menyembunyikan detail internal dan menyediakan akses terkontrol",
            "Mewarisi seluruh method dari superclass",
            "Menjalankan method yang sama dengan perilaku berbeda",
          ].map((option, index) => (
            <div
              key={option}
              className={cn(
                "rounded-md border px-2.5 py-1.5 text-xs leading-relaxed",
                index === 0
                  ? "border-[#CBE3D8] bg-[#EFF8F4] text-[#1F4A38]"
                  : "border-[#E6DDCA] text-[#6D6656]"
              )}
            >
              {option}
            </div>
          ))}
        </div>
      </PreviewCard>
    ),
  },
  {
    id: "match-concept",
    label: "Cocokkan Konsep",
    icon: Layers,
    title: "Hubungkan istilah dan definisi",
    description:
      "Pasangkan konsep PBO dengan definisinya untuk memperkuat peta mental antar istilah.",
    preview: (
      <PreviewCard>
        <p className="text-xs font-medium text-[#24343C]">Cocokkan istilah dengan definisinya.</p>
        <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
          <div className="space-y-1.5">
            {["Inheritance", "Polymorphism", "Encapsulation"].map((term) => (
              <div
                key={term}
                className="rounded-md border border-[#D8D0BE] bg-[#E9EFE8] px-2.5 py-1.5 font-medium text-[#2E5A6B]"
              >
                {term}
              </div>
            ))}
          </div>
          <div className="space-y-1.5">
            {[
              "Pewarisan sifat superclass",
              "Satu antarmuka, banyak bentuk",
              "Pembungkusan data & perilaku",
            ].map((definition) => (
              <div
                key={definition}
                className="rounded-md border border-[#E6DDCA] bg-[#FFFCF4] px-2.5 py-1.5 leading-relaxed text-[#4A5560]"
              >
                {definition}
              </div>
            ))}
          </div>
        </div>
      </PreviewCard>
    ),
  },
  {
    id: "code-challenge",
    label: "Tantangan Kode",
    icon: SquareCode,
    title: "Tulis implementasi mandiri",
    description:
      "Rancang class atau method sesuai spesifikasi, lalu bandingkan dengan solusi acuan dan rubrik.",
    preview: (
      <PreviewCard>
        <p className="text-xs font-medium text-[#24343C]">
          Lengkapi class berikut agar memenuhi rubrik.
        </p>
        <div className="mt-2">
          <MiniCode>
            <span className="text-[#8FB6E0]">public class</span>{" "}
            <span className="text-[#7FD1C8]">Buku</span> {"{"}\n
            {"  "}<span className="text-[#8FB6E0]">private</span>{" "}
            <span className="text-[#8FB6E0]">String</span> judul;{"\n"}
            {"  "}<span className="text-[#7C8794]">{"// constructor, getter, setter"}</span>
            {"\n}"}
          </MiniCode>
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {["Constructor", "Getter", "Setter", "Validasi"].map((item) => (
            <span
              key={item}
              className="rounded-full border border-[#D5DCCF] bg-[#EAF0E9] px-2 py-0.5 text-[10px] font-medium text-[#4A6E5E]"
            >
              {item}
            </span>
          ))}
        </div>
      </PreviewCard>
    ),
  },
];

export function CheckpointShowcase() {
  return (
    <Tabs defaultValue={TYPES[0].id} className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
      <div>
        <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#5C7F6D]">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> Belajar Aktif
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#24343C]">
          Enam cara menguji pemahaman Anda
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#6D6656]">
          Checkpoint tersebar di sela materi dengan umpan balik dan pembahasan. Fokusnya bukan
          menghafal, tetapi memahami cara kerja kode Java dan konsep PBO di baliknya.
        </p>
        <TabsList className="mt-5 flex h-auto flex-wrap justify-start gap-1.5 rounded-none border-0 bg-transparent p-0">
          {TYPES.map((type) => (
            <TabsTrigger
              key={type.id}
              value={type.id}
              className="gap-1.5 rounded-full border border-[#E6DDCA] bg-[#FFFCF4] px-3 py-1.5 text-xs text-[#6D6656] hover:border-[#CBBFA8] hover:text-[#24343C] data-[state=active]:border-[#2E5A6B] data-[state=active]:bg-[#E9EFE8] data-[state=active]:text-[#2E5A6B] data-[state=active]:shadow-none"
            >
              <type.icon className="h-3.5 w-3.5" aria-hidden="true" />
              {type.label}
            </TabsTrigger>
          ))}
        </TabsList>
        <Link
          href="/materi"
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#2E5A6B] hover:underline"
        >
          Mulai dari bab pertama <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      <div>
        {TYPES.map((type) => (
          <TabsContent key={type.id} value={type.id} className="mt-0">
            <div className="rounded-2xl border border-[#E6DDCA] bg-[#F4EEDF] p-4 sm:p-5">
              <div className="mb-3 flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFFCF4] text-[#2E5A6B] shadow-[0_1px_2px_rgba(23,33,43,0.06)]">
                  <type.icon className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-[#24343C]">{type.title}</h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#6D6656]">
                    {type.description}
                  </p>
                </div>
              </div>
              {type.preview}
            </div>
          </TabsContent>
        ))}
      </div>
    </Tabs>
  );
}