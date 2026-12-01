import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { ProgressDashboardClient } from "@/components/progress/progress-dashboard-client";

export const metadata: Metadata = {
  title: "Progres Belajar",
  description:
    "Statistik progres, penyelesaian bab, performa latihan, riwayat simulasi, serta ekspor/impor data lokal.",
};

export default function ProgresPage() {
  return (
    <>
      <PageHeader
        eyebrow="Progres"
        title="Progres & Data Belajar"
        description="Seluruh progres disimpan lokal di perangkat Anda (localStorage) dan tidak disinkronkan ke cloud. Gunakan ekspor/impor JSON untuk mencadangkan atau memindahkan data."
      />
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
        <ProgressDashboardClient />
      </div>
    </>
  );
}