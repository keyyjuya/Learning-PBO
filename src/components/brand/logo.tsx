"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";

/**
 * Official PBOVERSE brand mark: a graduation cap whose mortarboard doubles as
 * an open book, on a warm teal board. Rendered inline so it stays crisp and
 * uses unique gradient/filter ids per instance.
 */
export function LogoMark({
  className,
  title = "PBOVERSE",
}: {
  className?: string;
  title?: string;
}) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const bg = `pbv-bg-${id}`;
  const left = `pbv-left-${id}`;
  const right = `pbv-right-${id}`;
  const cap = `pbv-cap-${id}`;

  return (
    <svg
      viewBox="0 0 512 512"
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
      className={cn("block", className)}
    >
      <defs>
        <linearGradient id={bg} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#37687D" />
          <stop offset="0.55" stopColor="#2E5A6B" />
          <stop offset="1" stopColor="#1F3F4B" />
        </linearGradient>
        <linearGradient id={left} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFDF8" />
          <stop offset="1" stopColor="#F1E9D8" />
        </linearGradient>
        <linearGradient id={right} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F6EFE0" />
          <stop offset="1" stopColor="#DFD2B8" />
        </linearGradient>
        <filter id={cap} x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow
            dx="0"
            dy="6"
            stdDeviation="6"
            floodColor="#12262D"
            floodOpacity="0.24"
          />
        </filter>
      </defs>
      <rect width="512" height="512" rx="116" fill={`url(#${bg})`} />
      <rect
        x="10"
        y="10"
        width="492"
        height="492"
        rx="106"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.14"
        strokeWidth="2"
      />
      {/* Cap head with a flat base */}
      <path
        d="M192 250 H320 V314 Q320 334 300 334 H212 Q192 334 192 314 Z"
        fill="#FFFCF4"
      />
      {/* Mortarboard that reads as an open book */}
      <g filter={`url(#${cap})`}>
        <path d="M256 160 L124 222 L256 285 Z" fill={`url(#${left})`} />
        <path d="M256 160 L388 222 L256 285 Z" fill={`url(#${right})`} />
        <path
          d="M256 166 V281"
          stroke="#C9B891"
          strokeWidth="3"
          strokeOpacity="0.55"
        />
      </g>
      {/* Tassel */}
      <path
        d="M388 222 C400 254 400 280 396 300"
        fill="none"
        stroke="#FFFCF4"
        strokeWidth="16"
        strokeLinecap="round"
      />
      <circle cx="396" cy="318" r="17" fill="#E0B877" />
      <path
        d="M396 335 V354"
        fill="none"
        stroke="#E0B877"
        strokeWidth="10"
        strokeLinecap="round"
      />
    </svg>
  );
}