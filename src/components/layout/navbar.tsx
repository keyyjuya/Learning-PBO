"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  ChevronDown,
  Code2,
  Compass,
  GraduationCap,
  History,
  LayoutDashboard,
  ListChecks,
  Menu,
  Play,
  Sparkles,
  Timer,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Dropdown } from "@/components/ui/dropdown";
import { QuickSearch } from "@/components/layout/quick-search";
import { ALL_CHAPTERS } from "@/content/chapters";

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function PanelLink({
  href,
  title,
  description,
  icon: Icon,
  onNavigate,
  compact,
}: {
  href: string;
  title: string;
  description?: string;
  icon?: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  onNavigate: () => void;
  compact?: boolean;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className={cn(
        "group flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-[#F4EEDF]",
        compact && "items-center"
      )}
    >
      {Icon ? (
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#E9EFE8] text-[#2E5A6B] transition-colors group-hover:bg-[#DDE9DC]">
          <Icon className="h-4 w-4" aria-hidden={true} />
        </span>
      ) : null}
      <span className="min-w-0">
        <span className="block text-sm font-medium text-[#24343C] group-hover:text-[#2E5A6B]">
          {title}
        </span>
        {description ? (
          <span className="mt-0.5 block text-xs leading-relaxed text-[#6D6656]">
            {description}
          </span>
        ) : null}
      </span>
      <ArrowRight
        className="ml-auto mt-1 h-3.5 w-3.5 shrink-0 text-[#CBBFA8] transition-transform group-hover:translate-x-0.5 group-hover:text-[#2E5A6B]"
        aria-hidden="true"
      />
    </Link>
  );
}

const MOBILE_SECTIONS = [
  {
    id: "materi",
    label: "Materi",
    links: [
      { href: "/materi", label: "Semua materi Modul 1–8" },
      ...ALL_CHAPTERS.map((chapter) => ({
        href: `/materi/${chapter.slug}`,
        label: `Bab ${String(chapter.number).padStart(2, "0")} — ${chapter.title}`,
      })),
    ],
  },
  {
    id: "latihan",
    label: "Latihan",
    links: [
      { href: "/latihan", label: "Pusat Latihan Soal" },
      { href: "/praktik-kode", label: "Praktik Kode Java" },
      ...ALL_CHAPTERS.map((chapter) => ({
        href: `/latihan/${chapter.slug}`,
        label: `Latihan Bab ${String(chapter.number).padStart(2, "0")}`,
      })),
    ],
  },
  {
    id: "simulasi",
    label: "Simulasi UAS",
    links: [
      { href: "/simulasi-uas", label: "Ikhtisar paket simulasi" },
      { href: "/simulasi-uas/mulai", label: "Mulai simulasi 120 menit" },
      { href: "/progres", label: "Riwayat & analisis hasil" },
    ],
  },
  {
    id: "progres",
    label: "Progres",
    links: [
      { href: "/progres", label: "Progres belajar" },
      { href: "/dashboard", label: "Dashboard" },
    ],
  },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const materiActive = isActive(pathname, "/materi") || isActive(pathname, "/latihan") || isActive(pathname, "/praktik-kode");
  const uasActive = isActive(pathname, "/simulasi-uas");
  const progresActive = isActive(pathname, "/progres") || isActive(pathname, "/dashboard");

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b bg-[#FFFCF4]/90 backdrop-blur-md transition-shadow duration-200",
        scrolled ? "border-[#E6DDCA] shadow-[0_8px_30px_-24px_rgba(23,33,43,0.45)]" : "border-[#E6DDCA]"
      )}
    >
      <div className="mx-auto flex h-14 max-w-[1280px] items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" className="group flex shrink-0 items-center gap-2" aria-label="PBOVERSE Beranda">
          <span className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-md bg-[#2E5A6B] text-white transition-transform group-hover:-rotate-3">
            <GraduationCap className="h-4.5 w-4.5" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[0.95rem] font-semibold tracking-tight text-[#24343C]">
              PBOVERSE
            </span>
            <span className="mt-0.5 hidden text-[9px] font-medium uppercase tracking-[0.18em] text-[#9A9280] sm:block">
              PBO Learning
            </span>
          </span>
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-0.5 lg:flex">
          <Link
            href="/"
            aria-current={isActive(pathname, "/") ? "page" : undefined}
            className={cn(
              "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
              isActive(pathname, "/")
                ? "bg-[#E9EFE8] text-[#2E5A6B]"
                : "text-[#6D6656] hover:bg-[#F4EEDF] hover:text-[#24343C]"
            )}
          >
            Beranda
          </Link>

          <Dropdown
            label="Materi"
            ariaLabel="Menu materi"
            panelLabel="Materi Modul 1–8"
            panelClassName="w-[min(92vw,600px)]"
            triggerClassName={cn(materiActive && "bg-[#E9EFE8] text-[#2E5A6B]")}
          >
            {(close) => (
              <div>
                <div className="flex items-center justify-between px-3 pb-2 pt-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9A9280]">
                    8 Modul Pembelajaran
                  </p>
                  <span className="rounded-full bg-[#E9EFE8] px-2 py-0.5 text-[10px] font-medium text-[#2E5A6B]">
                    ±{ALL_CHAPTERS.reduce((sum, c) => sum + c.estimatedMinutes, 0)} menit
                  </span>
                </div>
                <div className="grid gap-0.5 sm:grid-cols-2">
                  {ALL_CHAPTERS.map((chapter) => (
                    <Link
                      key={chapter.id}
                      href={`/materi/${chapter.slug}`}
                      onClick={close}
                      className="group flex items-center gap-2.5 rounded-md px-3 py-2 transition-colors hover:bg-[#F4EEDF]"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#EFE7D5] text-[11px] font-semibold text-[#4A5560] group-hover:bg-[#E9EFE8] group-hover:text-[#2E5A6B]">
                        {String(chapter.number).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm text-[#24343C] group-hover:text-[#2E5A6B]">
                          {chapter.title}
                        </span>
                        <span className="block truncate text-[11px] text-[#9A9280]">
                          {chapter.checkpoints.length} checkpoint · ±{chapter.estimatedMinutes} mnt
                        </span>
                      </span>
                    </Link>
                  ))}
                </div>
                <div className="mt-1 flex items-center justify-between border-t border-[#EFE7D6] px-3 pt-2.5">
                  <span className="flex items-center gap-1.5 text-[11px] text-[#9A9280]">
                    <Sparkles className="h-3 w-3 text-[#5C7F6D]" aria-hidden="true" /> 6 jenis checkpoint interaktif
                  </span>
                  <Link
                    href="/materi"
                    onClick={close}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#2E5A6B] hover:underline"
                  >
                    Lihat semua materi <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            )}
          </Dropdown>

          <Dropdown
            label="Latihan"
            ariaLabel="Menu latihan"
            panelLabel="Latihan soal"
            panelClassName="w-[min(92vw,520px)]"
            triggerClassName={cn(isActive(pathname, "/latihan") && "bg-[#E9EFE8] text-[#2E5A6B]")}
          >
            {(close) => (
              <div>
                <div className="grid gap-1 p-0.5 sm:grid-cols-2">
                  <PanelLink
                    href="/latihan"
                    title="Pusat Latihan"
                    description="56 soal dengan filter bab, jenis, dan tingkat."
                    icon={ListChecks}
                    onNavigate={close}
                  />
                  <PanelLink
                    href="/praktik-kode"
                    title="Praktik Kode"
                    description="Monaco editor + prediksi output."
                    icon={Code2}
                    onNavigate={close}
                  />
                </div>
                <div className="mt-1 border-t border-[#EFE7D6] pt-2">
                  <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9A9280]">
                    Latihan per bab
                  </p>
                  <div className="grid grid-cols-2 gap-0.5">
                    {ALL_CHAPTERS.map((chapter) => (
                      <Link
                        key={chapter.id}
                        href={`/latihan/${chapter.slug}`}
                        onClick={close}
                        className="truncate rounded-md px-3 py-1.5 text-xs text-[#4A5560] transition-colors hover:bg-[#F4EEDF] hover:text-[#2E5A6B]"
                      >
                        Bab {String(chapter.number).padStart(2, "0")} · {chapter.title}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </Dropdown>

          <Dropdown
            label="Simulasi UAS"
            ariaLabel="Menu simulasi UAS"
            panelLabel="Simulasi UAS"
            panelClassName="w-[min(92vw,340px)]"
            triggerClassName={cn(uasActive && "bg-[#E9EFE8] text-[#2E5A6B]")}
          >
            {(close) => (
              <div>
                <PanelLink
                  href="/simulasi-uas"
                  title="Ikhtisar paket"
                  description="40 soal · 120 menit · Modul 1–8."
                  icon={Timer}
                  onNavigate={close}
                />
                <PanelLink
                  href="/simulasi-uas/mulai"
                  title="Mulai simulasi"
                  description="Timer berjalan dan jawaban tersimpan otomatis."
                  icon={Play}
                  onNavigate={close}
                />
                <PanelLink
                  href="/progres"
                  title="Riwayat & analisis"
                  description="Lihat skor objektif dan evaluasi rubrik."
                  icon={History}
                  onNavigate={close}
                />
                <div className="mx-1 mt-1 rounded-lg border border-[#D8D0BE] bg-[#E9EFE8] p-3">
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold text-[#2E5A6B]">
                    <Sparkles className="h-3 w-3" aria-hidden="true" /> Tips
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#4A5560]">
                    Selesaikan checkpoint tiap bab sebelum mencoba simulasi penuh.
                  </p>
                </div>
              </div>
            )}
          </Dropdown>

          <Dropdown
            label="Progres"
            ariaLabel="Menu progres"
            panelLabel="Progres dan dashboard"
            panelClassName="w-[min(92vw,300px)]"
            triggerClassName={cn(progresActive && "bg-[#E9EFE8] text-[#2E5A6B]")}
          >
            {(close) => (
              <div>
                <PanelLink
                  href="/progres"
                  title="Progres Belajar"
                  description="Statistik bab, latihan, dan riwayat simulasi."
                  icon={BarChart3}
                  onNavigate={close}
                />
                <PanelLink
                  href="/dashboard"
                  title="Dashboard"
                  description="Lanjutkan bab terakhir dan rekomendasi."
                  icon={LayoutDashboard}
                  onNavigate={close}
                />
                <PanelLink
                  href="/progres"
                  title="Kelola data lokal"
                  description="Ekspor, impor, dan reset progres."
                  icon={Compass}
                  onNavigate={close}
                />
              </div>
            )}
          </Dropdown>

          <Link
            href="/tentang"
            aria-current={isActive(pathname, "/tentang") ? "page" : undefined}
            className={cn(
              "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
              isActive(pathname, "/tentang")
                ? "bg-[#E9EFE8] text-[#2E5A6B]"
                : "text-[#6D6656] hover:bg-[#F4EEDF] hover:text-[#24343C]"
            )}
          >
            Tentang
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden lg:block">
            <QuickSearch variant="desktop" />
          </div>
          <Button asChild size="sm" className="hidden md:inline-flex">
            <Link href="/dashboard">
              <LayoutDashboard className="h-3.5 w-3.5" aria-hidden="true" />
              Dashboard
            </Link>
          </Button>
          <div className="lg:hidden">
            <QuickSearch variant="mobile" />
          </div>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-[#E6DDCA] text-[#24343C] transition-colors hover:bg-[#F4EEDF] lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-navigation"
          aria-label="Navigasi seluler"
          className="max-h-[calc(100vh-3.5rem)] overflow-y-auto border-t border-[#E6DDCA] bg-[#FFFCF4] px-4 pb-6 pt-3 lg:hidden"
        >
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className={cn(
              "block rounded-md px-3 py-2 text-sm font-medium",
              isActive(pathname, "/")
                ? "bg-[#E9EFE8] text-[#2E5A6B]"
                : "text-[#24343C] hover:bg-[#F4EEDF]"
            )}
          >
            Beranda
          </Link>

          {MOBILE_SECTIONS.map((section) => {
            const expanded = mobileSection === section.id;
            const active =
              (section.id === "materi" && (isActive(pathname, "/materi") || isActive(pathname, "/praktik-kode"))) ||
              (section.id === "latihan" && isActive(pathname, "/latihan")) ||
              (section.id === "simulasi" && isActive(pathname, "/simulasi-uas")) ||
              (section.id === "progres" && (isActive(pathname, "/progres") || isActive(pathname, "/dashboard")));
            return (
              <div key={section.id}>
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setMobileSection(expanded ? null : section.id)}
                  className={cn(
                    "flex w-full cursor-pointer items-center justify-between rounded-md px-3 py-2 text-sm font-medium",
                    active ? "bg-[#E9EFE8] text-[#2E5A6B]" : "text-[#24343C] hover:bg-[#F4EEDF]"
                  )}
                >
                  {section.label}
                  <ChevronDown
                    className={cn("h-4 w-4 text-[#6D6656] transition-transform", expanded && "rotate-180")}
                    aria-hidden="true"
                  />
                </button>
                <div
                  className="grid transition-[grid-template-rows] duration-300 ease-out"
                  style={{ gridTemplateRows: expanded ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <ul className="ml-2 mt-1 space-y-0.5 border-l border-[#E6DDCA] pl-3">
                      {section.links.map((link) => (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            onClick={() => setOpen(false)}
                            className="block rounded-md px-2.5 py-1.5 text-sm text-[#4A5560] hover:bg-[#F4EEDF] hover:text-[#2E5A6B]"
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}

          <Link
            href="/tentang"
            onClick={() => setOpen(false)}
            className={cn(
              "block rounded-md px-3 py-2 text-sm font-medium",
              isActive(pathname, "/tentang")
                ? "bg-[#E9EFE8] text-[#2E5A6B]"
                : "text-[#24343C] hover:bg-[#F4EEDF]"
            )}
          >
            Tentang
          </Link>

          <Link
            href="/dashboard"
            onClick={() => setOpen(false)}
            className="mt-2 flex items-center justify-center gap-2 rounded-md bg-[#2E5A6B] px-3 py-2.5 text-center text-sm font-medium text-white"
          >
            <LayoutDashboard className="h-4 w-4" aria-hidden="true" /> Buka Dashboard
          </Link>
        </nav>
      ) : null}
    </header>
  );
}