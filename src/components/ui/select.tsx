"use client";

import { useId } from "react";
import { ChevronDown, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  id?: string;
  label?: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  icon?: LucideIcon;
  className?: string;
  disabled?: boolean;
  hideLabel?: boolean;
  hint?: string;
}

/**
 * Accessible native select styled to match the editorial design system.
 * A native control is used deliberately: it keeps dropdowns keyboard and
 * screen-reader friendly on every platform, including mobile.
 */
export function Select({
  id,
  label,
  value,
  onChange,
  options,
  icon: Icon,
  className,
  disabled,
  hideLabel,
  hint,
}: SelectProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;

  return (
    <div className={cn("w-full", className)}>
      {label ? (
        <label
          htmlFor={selectId}
          className={cn(
            "mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#64748B]",
            hideLabel && "sr-only"
          )}
        >
          {Icon ? <Icon className="h-3.5 w-3.5 text-[#315E8A]" aria-hidden="true" /> : null}
          {label}
        </label>
      ) : null}
      <div className="relative">
        <select
          id={selectId}
          value={value}
          disabled={disabled}
          onChange={(event) => onChange(event.target.value)}
          className={cn(
            "h-9 w-full cursor-pointer appearance-none rounded-md border border-[#E5EAF0] bg-white py-1 pl-3 pr-9 text-sm text-[#17212B] shadow-[0_1px_1px_rgba(23,33,43,0.02)] transition-colors hover:border-[#CBD5E1] focus-visible:border-[#315E8A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315E8A]/25 disabled:cursor-not-allowed disabled:opacity-50",
            Icon && "pl-8"
          )}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {Icon ? (
          <Icon
            className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#315E8A]"
            aria-hidden="true"
          />
        ) : null}
        <ChevronDown
          className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]"
          aria-hidden="true"
        />
      </div>
      {hint ? <p className="mt-1 text-[11px] text-[#94A3B8]">{hint}</p> : null}
    </div>
  );
}