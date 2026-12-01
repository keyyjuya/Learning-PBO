"use client";

import { useEffect, useMemo, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Code2,
  GraduationCap,
  Info,
  LayoutDashboard,
  Search,
  Timer,
} from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { ALL_CHAPTERS } from "@/content/chapters";
import { cn } from "@/lib/utils";

const PAGES = [
  { href: "/", label: "Beranda", icon: GraduationCap, keywords: "home awal" },
  { href: "/dashboard", label: "Dashboard belajar", icon: LayoutDashboard, keywords: "ringkasan" },
  { href: "/materi", label: "Materi Modul 1–8", icon: BookOpen, keywords: "bab modul belajar" },
  { href: "/latihan", label: "Pusat Latihan Soal", icon: BookOpen, keywords: "soal quiz latihan" },
  { href: "/praktik-kode", label: "Praktik Kode Java", icon: Code2, keywords: "monaco editor kode" },
  { href: "/simulasi-uas", label: "Simulasi UAS", icon: Timer, keywords: "ujian uas 120 menit" },
  { href: "/progres", label: "Progres Belajar", icon: BarChart3, keywords: "statistik riwayat" },
  { href: "/tentang", label: "Tentang PBOVERSE", icon: Info, keywords: "info privasi sumber" },
];

interface QuickSearchProps {
  variant?: "desktop" | "mobile";
}

export function QuickSearch({ variant = "desktop" }: QuickSearchProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const normalized = query.trim().toLowerCase();

  const pages = useMemo(() => {
    if (!normalized) return PAGES.slice(0, 6);
    return PAGES.filter(
      (page) =>
        page.label.toLowerCase().includes(normalized) ||
        page.keywords.includes(normalized)
    );
  }, [normalized]);

  const chapters = useMemo(() => {
    if (!normalized) return ALL_CHAPTERS.slice(0, 5);
    return ALL_CHAPTERS.filter(
      (chapter) =>
        chapter.title.toLowerCase().includes(normalized) ||
        chapter.subtitle.toLowerCase().includes(normalized) ||
        `modul ${chapter.number}`.includes(normalized) ||
        `bab ${chapter.number}`.includes(normalized)
    );
  }, [normalized]);

  const empty = pages.length === 0 && chapters.length === 0;
  const firstHref = pages[0]?.href ?? (chapters[0] ? `/materi/${chapters[0].slug}` : null);

  function handleInputKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter" && firstHref) {
      event.preventDefault();
      router.push(firstHref);
      setOpen(false);
    }
  }

  return (
    <>
      {variant === "desktop" ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex h-8 cursor-pointer items-center gap-2 rounded-md border border-[#E5EAF0] bg-[#F8FAFC] px-2.5 text-xs text-[#64748B] transition-colors hover:border-[#CBD5E1] hover:text-[#17212B]"
          aria-label="Cari halaman dan materi"
        >
          <Search className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="hidden xl:inline">Cari materi…</span>
          <kbd className="hidden items-center gap-0.5 rounded border border-[#E5EAF0] bg-white px-1.5 py-0.5 font-mono text-[10px] text-[#94A3B8] xl:inline-flex">
            Ctrl K
          </kbd>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-[#E5EAF0] text-[#17212B] transition-colors hover:bg-[#F8FAFC]"
          aria-label="Cari halaman dan materi"
        >
          <Search className="h-4 w-4" aria-hidden="true" />
        </button>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-xl gap-0 overflow-hidden p-0">
          <DialogTitle className="sr-only">Cari materi dan halaman</DialogTitle>
          <DialogDescription className="sr-only">
            Ketik untuk mencari bab Modul 1–8 atau halaman aplikasi PBOVERSE.
          </DialogDescription>

          <div className="flex items-center gap-2.5 border-b border-[#E5EAF0] px-4 py-3">
            <Search className="h-4 w-4 shrink-0 text-[#315E8A]" aria-hidden="true" />
            <input
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={handleInputKeyDown}
              placeholder="Cari bab, konsep, atau halaman…"
              className="h-7 w-full bg-transparent text-sm text-[#17212B] placeholder:text-[#94A3B8] focus:outline-none"
              aria-label="Kata kunci pencarian"
            />
            <kbd className="rounded border border-[#E5EAF0] bg-[#F8FAFC] px-1.5 py-0.5 font-mono text-[10px] text-[#94A3B8]">
              Esc
            </kbd>
          </div>

          <div className="max-h-[min(60vh,420px)] overflow-y-auto p-2">
            {empty ? (
              <p className="px-3 py-8 text-center text-sm text-[#64748B]">
                Tidak ada hasil untuk “{query}”. Coba kata kunci lain.
              </p>
            ) : null}

            {pages.length > 0 ? (
              <div className="mb-1">
                <p className="px-2 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#94A3B8]">
                  Halaman
                </p>
                {pages.map((page) => (
                  <Link
                    key={page.href}
                    href={page.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-center gap-3 rounded-md px-2.5 py-2 text-sm text-[#334155] transition-colors hover:bg-[#F1F6FA] hover:text-[#17212B]"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#F1F6FA] text-[#315E8A]">
                      <page.icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="flex-1">{page.label}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 text-[#CBD5E1] transition-transform group-hover:translate-x-0.5 group-hover:text-[#315E8A]"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            ) : null}

            {chapters.length > 0 ? (
              <div>
                <p className="px-2 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#94A3B8]">
                  Modul
                </p>
                {chapters.map((chapter) => (
                  <Link
                    key={chapter.id}
                    href={`/materi/${chapter.slug}`}
                    onClick={() => setOpen(false)}
                    className="group flex items-center gap-3 rounded-md px-2.5 py-2 transition-colors hover:bg-[#F1F6FA]"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#F7F7F4] text-[11px] font-semibold text-[#475569]">
                      {String(chapter.number).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm text-[#334155] group-hover:text-[#17212B]">
                        {chapter.title}
                      </span>
                      <span className="block truncate text-xs text-[#94A3B8]">
                        {chapter.subtitle}
                      </span>
                    </span>
                    <ArrowRight
                      className="h-3.5 w-3.5 shrink-0 text-[#CBD5E1] transition-transform group-hover:translate-x-0.5 group-hover:text-[#315E8A]"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            ) : null}
          </div>

          <div className={cn("flex items-center justify-between border-t border-[#E5EAF0] bg-[#F8FAFC] px-4 py-2 text-[11px] text-[#94A3B8]")}>
            <span>Tekan Enter untuk membuka hasil pertama</span>
            <span className="hidden sm:inline">Ctrl / ⌘ + K untuk membuka pencarian</span>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}