"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BookOpen, GraduationCap, LayoutDashboard, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/materi", label: "Materi" },
  { href: "/latihan", label: "Latihan" },
  { href: "/simulasi-uas", label: "Simulasi UAS" },
  { href: "/progres", label: "Progres" },
  { href: "/tentang", label: "Tentang" },
];

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E5EAF0] bg-white/95 backdrop-blur-[2px]">
      <div className="mx-auto flex h-14 max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2" aria-label="PBOVERSE Beranda">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#315E8A] text-white">
            <GraduationCap className="h-4.5 w-4.5" aria-hidden="true" />
          </span>
          <span className="text-[0.95rem] font-semibold tracking-tight text-[#17212B]">
            PBOVERSE
          </span>
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-[#F1F6FA] text-[#315E8A]"
                    : "text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#17212B]"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="secondary" size="sm" className="hidden lg:inline-flex">
            <Link href="/dashboard">
              <LayoutDashboard className="h-3.5 w-3.5" aria-hidden="true" />
              Dashboard
            </Link>
          </Button>
          <Button asChild size="sm" className="hidden sm:inline-flex lg:hidden">
            <Link href="/materi">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              Mulai Belajar
            </Link>
          </Button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E5EAF0] text-[#17212B] hover:bg-[#F8FAFC] lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-navigation"
          aria-label="Navigasi seluler"
          className="border-t border-[#E5EAF0] bg-white px-4 pb-4 pt-2 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "block rounded-md px-3 py-2 text-sm font-medium",
                      active
                        ? "bg-[#F1F6FA] text-[#315E8A]"
                        : "text-[#17212B] hover:bg-[#F8FAFC]"
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                href="/dashboard"
                onClick={() => setOpen(false)}
                className="mt-1 block rounded-md bg-[#315E8A] px-3 py-2 text-center text-sm font-medium text-white"
              >
                Dashboard
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
