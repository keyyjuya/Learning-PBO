"use client";

import type { ReactNode } from "react";
import { CircleHelp } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export interface CheckpointFeedback {
  status: "correct" | "incorrect" | "info";
  message: string;
}

export function CheckpointShell({
  kindLabel,
  title,
  prompt,
  children,
  feedback,
  explanation,
  footer,
  className,
}: {
  kindLabel: string;
  title: string;
  prompt?: string;
  children: ReactNode;
  feedback?: CheckpointFeedback | null;
  explanation?: string;
  footer?: ReactNode;
  className?: string;
}) {
  return (
    <section
      aria-label={`Checkpoint: ${title}`}
      className={cn(
        "rounded-xl border border-[#E6DDCA] border-l-[3px] border-l-[#5C7F6D] bg-[#FFFCF4] p-4 sm:p-5",
        className
      )}
    >
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Badge variant="default">
          <CircleHelp className="h-3 w-3" aria-hidden="true" />
          {kindLabel}
        </Badge>
        <h3 className="text-sm font-semibold text-[#24343C]">{title}</h3>
      </div>

      {prompt ? (
        <p className="mb-3 text-sm leading-relaxed text-[#3B4750]">{prompt}</p>
      ) : null}

      <div className="space-y-3">{children}</div>

      {feedback ? (
        <div
          role="status"
          className={cn(
            "mt-4 rounded-md border px-3.5 py-2.5 text-sm",
            feedback.status === "correct" && "border-[#CBE3D8] bg-[#EFF8F4] text-[#1F4A38]",
            feedback.status === "incorrect" && "border-[#EED2D2] bg-[#FDF3F3] text-[#7A2E2E]",
            feedback.status === "info" && "border-[#D8D0BE] bg-[#FFFCF4] text-[#24343C]"
          )}
        >
          <p className="flex items-start gap-2 font-medium">
            <span aria-hidden="true">
              {feedback.status === "correct" ? "✓" : feedback.status === "incorrect" ? "✕" : "•"}
            </span>
            <span>{feedback.message}</span>
          </p>
          {explanation ? (
            <p className="mt-1.5 pl-5 text-xs leading-relaxed text-[#4A5560]">{explanation}</p>
          ) : null}
        </div>
      ) : null}

      {footer ? <div className="mt-4 flex flex-wrap items-center gap-2">{footer}</div> : null}
    </section>
  );
}
