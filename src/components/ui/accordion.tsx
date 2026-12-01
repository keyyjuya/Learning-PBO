"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AccordionItem {
  id: string;
  title: ReactNode;
  content: ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  className?: string;
  defaultOpenId?: string;
  tone?: "default" | "plain";
}

export function Accordion({ items, className, defaultOpenId, tone = "default" }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? null);

  return (
    <div className={cn("space-y-2.5", className)}>
      {items.map((item) => {
        const open = openId === item.id;
        return (
          <div
            key={item.id}
            className={cn(
              "overflow-hidden rounded-lg border transition-colors",
              tone === "default" && "border-[#E6DDCA] bg-[#FFFCF4]",
              tone === "plain" && "border-[#E6DDCA] bg-[#F4EEDF]",
              open && "border-[#CBBFA8]"
            )}
          >
            <h3>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={`accordion-panel-${item.id}`}
                onClick={() => setOpenId(open ? null : item.id)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-3.5 text-left text-sm font-medium text-[#24343C] transition-colors hover:bg-[#F4EEDF] sm:px-5"
              >
                <span>{item.title}</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 shrink-0 text-[#6D6656] transition-transform duration-200",
                    open && "rotate-180 text-[#2E5A6B]"
                  )}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={`accordion-panel-${item.id}`}
              className="grid transition-[grid-template-rows] duration-300 ease-out"
              style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                <div className="border-t border-[#EFE7D6] px-4 py-3.5 text-sm leading-relaxed text-[#4A5560] sm:px-5">
                  {item.content}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}