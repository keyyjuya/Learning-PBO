import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { RouteTransition } from "@/components/layout/route-transition";
import { BackToTop } from "@/components/layout/back-to-top";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://zann06.github.io/"),
  title: {
    default: "PBOVERSE — Belajar PBO & Persiapan UAS",
    template: "%s | PBOVERSE",
  },
  description:
    "Platform belajar interaktif Pemrograman Berorientasi Objek (Java) berbasis Modul 1–8 beserta simulasi UAS 120 menit, latihan soal, dan pelacakan progres lokal.",
  applicationName: "PBOVERSE",
  keywords: [
    "PBO",
    "Pemrograman Berorientasi Objek",
    "Java",
    "UAS",
    "belajar Java",
    "ITERA",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "PBOVERSE",
    title: "PBOVERSE — Belajar PBO & Persiapan UAS",
    description:
      "Buku belajar PBO (Java) interaktif: 8 modul, demo kode, 56 soal latihan, dan simulasi UAS 120 menit.",
  },
  twitter: {
    card: "summary_large_image",
    title: "PBOVERSE — Belajar PBO & Persiapan UAS",
    description:
      "Buku belajar PBO (Java) interaktif: 8 modul, demo kode, 56 soal latihan, dan simulasi UAS 120 menit.",
  },
};

export const viewport: Viewport = {
  themeColor: "#2E5A6B",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <a
          href="#konten-utama"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#2E5A6B] focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Lompat ke konten utama
        </a>
        <ScrollProgress />
        <Navbar />
        <main id="konten-utama" className="flex-1">
          <RouteTransition>{children}</RouteTransition>
        </main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
