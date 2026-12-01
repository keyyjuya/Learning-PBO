"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 480);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Kembali ke atas halaman"
      className={cn(
        "fixed bottom-5 right-5 z-40 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E6DDCA] bg-[#FFFCF4] text-[#2E5A6B] shadow-[0_10px_30px_-12px_rgba(23,33,43,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#CBBFA8]",
        visible ? "pointer-events-auto opacity-100" : "pointer-events-none translate-y-2 opacity-0"
      )}
    >
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}