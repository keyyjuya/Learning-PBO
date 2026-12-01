import Link from "next/link";
import { ArrowRight, BookOpen, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ALL_CHAPTERS } from "@/content/chapters";

export default function NotFound() {
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 hero-glow" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-64 grid-pattern opacity-60"
        style={{
          maskImage: "linear-gradient(to bottom, black, transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto flex max-w-[1280px] flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
        <p className="font-mono text-sm font-semibold uppercase tracking-[0.3em] text-[#2E5A6B]">
          404
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#24343C] sm:text-4xl">
          Halaman tidak ditemukan
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-[#6D6656]">
          Tautan yang Anda buka mungkin sudah berubah atau tidak tersedia. Kembali ke beranda atau
          lanjutkan belajar dari daftar materi.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Button asChild>
            <Link href="/">Kembali ke Beranda</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/materi">
              <BookOpen className="h-4 w-4" aria-hidden="true" /> Lihat Materi
            </Link>
          </Button>
        </div>

        <div className="mt-10 w-full max-w-2xl rounded-xl border border-[#E6DDCA] bg-[#FFFCF4] p-4 text-left">
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#5C7F6D]">
            <Compass className="h-3.5 w-3.5" aria-hidden="true" /> Mungkin Anda mencari
          </p>
          <div className="mt-3 grid gap-1 sm:grid-cols-2">
            {ALL_CHAPTERS.slice(0, 6).map((chapter) => (
              <Link
                key={chapter.id}
                href={`/materi/${chapter.slug}`}
                className="group flex items-center justify-between gap-2 rounded-md px-2.5 py-2 text-sm text-[#4A5560] transition-colors hover:bg-[#F4EEDF] hover:text-[#2E5A6B]"
              >
                <span className="truncate">
                  Bab {String(chapter.number).padStart(2, "0")} — {chapter.title}
                </span>
                <ArrowRight
                  className="h-3.5 w-3.5 shrink-0 text-[#CBBFA8] transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}