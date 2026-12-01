import Link from "next/link";
import { ArrowRight, GraduationCap, ShieldCheck, Sparkles } from "lucide-react";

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
        {/* CTA band */}
        <div className="mb-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#E5EAF0] bg-white p-5 sm:flex-row sm:items-center sm:p-6">
          <div>
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#4F827D]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> Tetap konsisten
            </p>
            <p className="mt-1 text-sm font-medium text-[#17212B]">
              Satu bab setiap hari lebih baik daripada semalam sebelum UAS.
            </p>
            <p className="mt-0.5 text-xs text-[#64748B]">
              Progres Anda tersimpan lokal dan siap dilanjutkan kapan saja.
            </p>
          </div>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 rounded-md bg-[#315E8A] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#274D73]"
          >
            Buka Dashboard <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#315E8A] text-white">
                <GraduationCap className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-[0.95rem] font-semibold tracking-tight text-[#17212B]">
                  PBOVERSE
                </span>
                <span className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.18em] text-[#94A3B8]">
                  PBO Learning
                </span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#64748B]">
              Platform belajar interaktif Pemrograman Berorientasi Objek berbasis Modul 1–8
              beserta persiapan UAS. Seluruh data progres tersimpan lokal di browser Anda dan tidak
              disinkronkan ke cloud.
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              <span className="inline-flex items-center gap-1 rounded-full border border-[#E5EAF0] bg-white px-2.5 py-1 text-[11px] font-medium text-[#475569]">
                <ShieldCheck className="h-3 w-3 text-[#34765B]" aria-hidden="true" /> Frontend-only
              </span>
              <span className="rounded-full border border-[#E5EAF0] bg-white px-2.5 py-1 text-[11px] font-medium text-[#475569]">
                Data lokal
              </span>
              <span className="rounded-full border border-[#E5EAF0] bg-white px-2.5 py-1 text-[11px] font-medium text-[#475569]">
                Modul 1–8
              </span>
            </div>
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
          <p className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#34765B]" aria-hidden="true" />
            Tanpa backend, autentikasi, atau API berbayar
          </p>
        </div>
      </div>
    </footer>
  );
}