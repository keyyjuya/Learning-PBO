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
        "relative overflow-hidden border-b border-[#E5EAF0] bg-white",
        className
      )}
    >
      <div className="pointer-events-none absolute inset-0 hero-glow" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 opacity-[0.55] grid-pattern lg:block"
        style={{
          maskImage: "linear-gradient(to left, black, transparent 78%)",
          WebkitMaskImage: "linear-gradient(to left, black, transparent 78%)",
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1280px] px-4 py-10 sm:px-6 sm:py-14">
        {eyebrow ? (
          <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#315E8A]">
            <span className="h-px w-6 bg-[#4F827D]" aria-hidden="true" />
            {eyebrow}
          </p>
        ) : null}
        <h1 className="max-w-3xl text-[1.85rem] font-semibold leading-[1.15] tracking-tight text-[#17212B] sm:text-[2.5rem]">
          {title}
        </h1>
        {description ? (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#64748B]">{description}</p>
        ) : null}
        {children ? <div className="mt-6">{children}</div> : null}
      </div>
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#F8FAFC]/70 to-transparent"
        aria-hidden="true"
      />
    </div>
  );
}