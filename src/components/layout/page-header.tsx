import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
  className?: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
  className,
}: PageHeaderProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden border-b border-[#E6DDCA]",
        className
      )}
    >
      <div className="pointer-events-none absolute inset-0 hero-glow" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 opacity-70 grid-pattern lg:block"
        style={{
          maskImage: "linear-gradient(to left, black, transparent 78%)",
          WebkitMaskImage: "linear-gradient(to left, black, transparent 78%)",
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1280px] px-4 py-10 sm:px-6 sm:py-12">
        {eyebrow ? (
          <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#2E5A6B]">
            <span className="h-2 w-2 rounded-full bg-[#C0843A]" aria-hidden="true" />
            {eyebrow}
          </p>
        ) : null}
        <h1 className="max-w-3xl text-[1.85rem] font-semibold leading-[1.15] tracking-tight text-[#24343C] sm:text-[2.4rem]">
          {title}
        </h1>
        {description ? (
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#6D6656] sm:text-base">
            {description}
          </p>
        ) : null}
        {children ? <div className="mt-5">{children}</div> : null}
      </div>
    </div>
  );
}