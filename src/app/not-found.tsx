import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#315E8A]">404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#17212B]">
        Halaman tidak ditemukan
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-[#64748B]">
        Tautan yang Anda buka mungkin sudah berubah atau tidak tersedia. Kembali ke beranda atau
        lanjutkan belajar dari daftar materi.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        <Button asChild>
          <Link href="/">Kembali ke Beranda</Link>
        </Button>
        <Button asChild variant="secondary">
          <Link href="/materi">Lihat Materi</Link>
        </Button>
      </div>
    </div>
  );
}