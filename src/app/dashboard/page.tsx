import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { DashboardClient } from "@/components/progress/dashboard-client";

export const metadata: Metadata = {
  title: "Dashboard",
  description:
    "Ringkasan progres belajar, rekomendasi bab berikutnya, dan pintasan persiapan UAS.",
};

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        eyebrow="Dashboard"
        title="Ringkasan belajar Anda"
        description="Pantau bab yang sedang dipelajari, checkpoint yang lulus, serta kesiapan simulasi UAS. Progres hanya tersimpan di browser ini."
      />
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
        <DashboardClient />
      </div>
    </>
  );
}