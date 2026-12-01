"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { revealStagger } from "@/lib/motion/anime-helpers";
import { cn } from "@/lib/utils";

export function MotionReveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current) {
      revealStagger(ref.current.querySelectorAll("[data-reveal]"));
    }
  }, []);

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}
