import Link from "next/link";
import { GraduationCap } from "lucide-react";

const FOOTER_LINKS = [
  {
    title: "Belajar",
    links: [
      { href: "/materi", label: "Materi Modul 1–8" },
      { href: "/latihan", label: "Pusat Latihan" },
      { href: "/praktik-kode", label: "Praktik Kode Java" },
    ],
  },
  {
    title: "Evaluasi",
    links: [
      { href: "/simulasi-uas", label: "Simulasi UAS" },
      { href: "/simulasi-uas/mulai", label: "Mulai Simulasi 120 Menit" },
      { href: "/progres", label: "Progres Belajar" },
    ],
  },
  {
    title: "Informasi",
    links: [
      { href: "/dashboard", label: "Dashboard" },
      { href: "/tentang", label: "Tentang PBOVERSE" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[#E5EAF0] bg-[#F8FAFC]">
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#315E8A] text-white">
                <GraduationCap className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <span className="text-[0.95rem] font-semibold tracking-tight text-[#17212B]">
                PBOVERSE
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#64748B]">
              Platform belajar interaktif Pemrograman Berorientasi Objek berbasis Modul 1–8
              beserta persiapan UAS. Seluruh data progres tersimpan lokal di browser Anda dan
              tidak disinkronkan ke cloud.
            </p>
          </div>

          {FOOTER_LINKS.map((group) => (
            <div key={group.title}>
              <h2 className="text-sm font-semibold text-[#17212B]">{group.title}</h2>
              <ul className="mt-4 space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#64748B] transition-colors hover:text-[#315E8A]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#E5EAF0] pt-6 text-xs text-[#64748B] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} PBOVERSE. Materi bersumber dari Modul PBO 1–8.</p>
          <p>Frontend-only — tanpa backend, autentikasi, atau API berbayar.</p>
        </div>
      </div>
    </footer>
  );
}
