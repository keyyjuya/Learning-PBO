"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { Check, ChevronDown, type LucideIcon } from "lucide-react";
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
 * Custom, dependency-free select built on the ARIA listbox pattern.
 *
 * A native <select> is avoided on purpose so the popup matches the editorial
 * design system on every platform instead of falling back to the browser's
 * unstyled menu. Keyboard support (arrow keys, Home/End, Enter/Space, Escape,
 * Tab), screen-reader semantics, outside-click dismissal and active-option
 * scrolling are all handled here. Focus stays on the trigger button, so the
 * control behaves like a combobox.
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
  const baseId = id ?? generatedId;
  const labelId = `${baseId}-label`;
  const triggerId = `${baseId}-trigger`;
  const valueId = `${baseId}-value`;
  const listboxId = `${baseId}-listbox`;
  const optionId = (index: number) => `${baseId}-option-${index}`;

  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const lastIndex = Math.max(0, options.length - 1);
  const foundIndex = options.findIndex((option) => option.value === value);
  const selectedIndex = foundIndex === -1 ? 0 : foundIndex;
  const selected = options[selectedIndex];
  // Derive a valid highlight at render time so the list can change size freely.
  const active = Math.min(activeIndex, lastIndex);

  // Close when clicking outside the control.
  useEffect(() => {
    if (!open) return;
    function handlePointerDown(event: PointerEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [open]);

  // Keep the highlighted option visible while navigating with the keyboard.
  useEffect(() => {
    if (!open) return;
    const node = listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`);
    node?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  function openMenu() {
    setActiveIndex(selectedIndex);
    setOpen(true);
  }

  function commit(index: number) {
    const option = options[index];
    if (!option) return;
    if (option.value !== value) onChange(option.value);
    setOpen(false);
    triggerRef.current?.focus();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (disabled) return;

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        if (!open) {
          openMenu();
        } else {
          setActiveIndex((index) => Math.min(lastIndex, index + 1));
        }
        break;
      case "ArrowUp":
        event.preventDefault();
        if (!open) {
          openMenu();
        } else {
          setActiveIndex((index) => Math.max(0, Math.min(index, lastIndex) - 1));
        }
        break;
      case "Home":
        if (open) {
          event.preventDefault();
          setActiveIndex(0);
        }
        break;
      case "End":
        if (open) {
          event.preventDefault();
          setActiveIndex(lastIndex);
        }
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        if (open) {
          commit(active);
        } else {
          openMenu();
        }
        break;
      case "Escape":
        if (open) {
          event.preventDefault();
          setOpen(false);
        }
        break;
      case "Tab":
        setOpen(false);
        break;
      default:
        break;
    }
  }

  return (
    <div className={cn("w-full", className)}>
      {label ? (
        <span
          id={labelId}
          className={cn(
            "mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#6D6656]",
            hideLabel && "sr-only"
          )}
        >
          {Icon ? <Icon className="h-3.5 w-3.5 text-[#2E5A6B]" aria-hidden="true" /> : null}
          {label}
        </span>
      ) : null}

      <div ref={containerRef} className="relative">
        <button
          ref={triggerRef}
          id={triggerId}
          type="button"
          disabled={disabled}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={open ? listboxId : undefined}
          aria-activedescendant={open && options.length > 0 ? optionId(active) : undefined}
          aria-labelledby={
            label ? `${labelId}${options.length > 0 ? ` ${valueId}` : ""}` : undefined
          }
          onClick={() => (open ? setOpen(false) : openMenu())}
          onKeyDown={handleKeyDown}
          className={cn(
            "flex h-9 w-full cursor-pointer items-center gap-2 rounded-md border border-[#E6DDCA] bg-[#FFFCF4] py-1 pl-3 pr-9 text-left text-sm text-[#24343C] shadow-[0_1px_1px_rgba(23,33,43,0.02)] transition-colors hover:border-[#CBBFA8] focus-visible:border-[#2E5A6B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5A6B]/25 disabled:cursor-not-allowed disabled:opacity-50",
            open && "border-[#2E5A6B] ring-2 ring-[#2E5A6B]/20",
            Icon && "pl-8"
          )}
        >
          {Icon ? (
            <Icon
              className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#2E5A6B]"
              aria-hidden="true"
            />
          ) : null}
          <span id={valueId} className="min-w-0 flex-1 truncate">
            {selected?.label ?? ""}
          </span>
          <ChevronDown
            className={cn(
              "pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9A9280] transition-transform duration-200",
              open && "rotate-180"
            )}
            aria-hidden="true"
          />
        </button>

        {open ? (
          <div
            ref={listRef}
            id={listboxId}
            role="listbox"
            aria-labelledby={label ? labelId : undefined}
            className="dropdown-pop absolute left-0 right-0 top-full z-50 mt-1 max-h-72 overflow-y-auto rounded-lg border border-[#E6DDCA] bg-[#FFFCF4] p-1 shadow-[0_18px_50px_-20px_rgba(23,33,43,0.35)]"
          >
            {options.length === 0 ? (
              <p className="px-2.5 py-2 text-xs text-[#9A9280]">Tidak ada pilihan.</p>
            ) : (
              options.map((option, index) => {
                const isSelected = index === selectedIndex;
                const isActive = index === active;
                return (
                  <button
                    key={optionId(index)}
                    type="button"
                    role="option"
                    id={optionId(index)}
                    tabIndex={-1}
                    aria-selected={isSelected}
                    data-index={index}
                    onMouseDown={(event) => event.preventDefault()}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => commit(index)}
                    className={cn(
                      "flex w-full cursor-pointer items-start gap-2 rounded-md px-2.5 py-2 text-left text-sm transition-colors",
                      isActive ? "bg-[#E9EFE8] text-[#2E5A6B]" : "text-[#24343C]",
                      isSelected && "font-medium"
                    )}
                  >
                    <span className="min-w-0 flex-1 whitespace-normal break-words">
                      {option.label}
                    </span>
                    {isSelected ? (
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2E5A6B]" aria-hidden="true" />
                    ) : null}
                  </button>
                );
              })
            )}
          </div>
        ) : null}
      </div>

      {hint ? <p className="mt-1 text-[11px] text-[#9A9280]">{hint}</p> : null}
    </div>
  );
}
