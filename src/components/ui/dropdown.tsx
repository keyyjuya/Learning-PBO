"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface DropdownProps {
  label: string;
  icon?: ReactNode;
  children: (close: () => void) => ReactNode;
  align?: "left" | "right";
  className?: string;
  triggerClassName?: string;
  panelClassName?: string;
  openOnHover?: boolean;
  ariaLabel?: string;
  panelLabel?: string;
}

/**
 * Lightweight, dependency-free dropdown used for navigation mega menus and
 * quick actions. Closes on outside click, Escape, and when `close` is called
 * by an item (e.g. after navigating).
 */
export function Dropdown({
  label,
  icon,
  children,
  align = "left",
  className,
  triggerClassName,
  panelClassName,
  openOnHover = false,
  ariaLabel,
  panelLabel,
}: DropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const hoverTimer = useRef<number | null>(null);

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: PointerEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  useEffect(() => {
    return () => {
      if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
    };
  }, []);

  function close() {
    setOpen(false);
  }

  const hoverHandlers = openOnHover
    ? {
        onMouseEnter: () => {
          if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
          setOpen(true);
        },
        onMouseLeave: () => {
          hoverTimer.current = window.setTimeout(() => setOpen(false), 120);
        },
      }
    : {};

  return (
    <div ref={containerRef} className={cn("relative", className)} {...hoverHandlers}>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={ariaLabel ?? label}
        onClick={() => setOpen((value) => !value)}
        className={cn(
          "inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium text-[#6D6656] transition-colors hover:bg-[#F4EEDF] hover:text-[#24343C]",
          open && "bg-[#E9EFE8] text-[#2E5A6B]",
          triggerClassName
        )}
      >
        {icon}
        {label}
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 transition-transform duration-200",
            open && "rotate-180"
          )}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div
          role="group"
          aria-label={panelLabel ?? label}
          className={cn(
            "absolute top-full z-50 mt-2 origin-top overflow-hidden rounded-xl border border-[#E6DDCA] bg-[#FFFCF4] p-2 shadow-[0_18px_50px_-20px_rgba(23,33,43,0.35)]",
            align === "right" ? "right-0" : "left-0",
            panelClassName
          )}
        >
          {children(close)}
        </div>
      ) : null}
    </div>
  );
}