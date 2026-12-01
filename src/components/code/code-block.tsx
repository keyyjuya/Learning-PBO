"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";

const JAVA_KEYWORDS = [
  "abstract", "assert", "boolean", "break", "byte", "case", "catch", "char", "class",
  "const", "continue", "default", "do", "double", "else", "enum", "extends", "final",
  "finally", "float", "for", "goto", "if", "implements", "import", "instanceof", "int",
  "interface", "long", "native", "new", "package", "private", "protected", "public",
  "return", "short", "static", "strictfp", "super", "switch", "synchronized", "this",
  "throw", "throws", "transient", "try", "void", "volatile", "while", "true", "false",
  "null", "var", "record", "sealed", "permits", "yield",
];

const TOKEN_PATTERN = new RegExp(
  [
    "(?<comment>\\/\\/[^\\n]*|\\/\\*.*?\\*\\/)",
    "(?<string>\"(?:\\\\.|[^\"\\\\])*\")",
    "(?<char>'(?:\\\\.|[^'\\\\])*')",
    "(?<annotation>@[A-Za-z_][A-Za-z0-9_]*)",
    "(?<number>\\b\\d+(?:\\.\\d+)?[fFdDlL]?\\b)",
    "(?<word>\\b[A-Za-z_][A-Za-z0-9_]*\\b)",
  ].join("|"),
  "g"
);

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function highlightLine(line: string): string {
  const escaped = escapeHtml(line);
  return escaped.replace(TOKEN_PATTERN, (match, ...rest) => {
    const groups = rest[rest.length - 1] as Record<string, string | undefined>;
    if (groups.comment) return `<span class="italic text-[#7C8C87]">${match}</span>`;
    if (groups.string || groups.char) return `<span class="text-[#A9D3A6]">${match}</span>`;
    if (groups.annotation) return `<span class="text-[#E4C583]">${match}</span>`;
    if (groups.number) return `<span class="text-[#E0AE67]">${match}</span>`;
    if (groups.word) {
      if (JAVA_KEYWORDS.includes(match)) return `<span class="text-[#94BCE0]">${match}</span>`;
      if (/^[A-Z]/.test(match)) return `<span class="text-[#84D2C4]">${match}</span>`;
    }
    return match;
  });
}

interface CodeBlockProps {
  code: string;
  title?: string;
  showLineNumbers?: boolean;
  className?: string;
  maxHeight?: number;
}

export function CodeBlock({
  code,
  title,
  showLineNumbers = true,
  className,
  maxHeight,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const highlighted = useMemo(
    () => code.replace(/\r\n/g, "\n").split("\n").map(highlightLine),
    [code]
  );

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className={cn("chalkboard overflow-hidden rounded-xl shadow-[0_20px_50px_-38px_rgba(29,43,50,0.9)]", className)}>
      <div className="flex items-center justify-between gap-3 border-b border-[#2b3d44] px-3.5 py-2">
        <span className="flex min-w-0 items-center gap-2">
          <span className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#c4705f]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#d6b36b]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#7fa98a]" />
          </span>
          <span className="truncate font-mono text-xs text-[#a9b8b4]">{title ?? "Java"}</span>
        </span>
        <div className="flex shrink-0 items-center gap-2">
          <span className="hidden items-center gap-1 rounded-full border border-[#33474e] bg-[#22333a] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-[#8fb0aa] sm:inline-flex">
            <Terminal className="h-3 w-3" aria-hidden="true" /> Java
          </span>
          <button
            type="button"
            onClick={handleCopy}
            aria-label="Salin kode ke clipboard"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#33474e] px-2 py-1 text-xs font-medium text-[#c7d5d0] transition-colors hover:bg-[#22333a]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#8fbf9a]" aria-hidden="true" /> Tersalin
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" /> Salin
              </>
            )}
          </button>
        </div>
      </div>
      <div className="overflow-auto" style={maxHeight ? { maxHeight } : undefined}>
        <pre className="min-w-full text-[12.5px] leading-[1.75] sm:text-[13px]">
          <code className="block font-mono text-[#E3E9E4]">
            {highlighted.map((line, index) => (
              <span key={index} className="flex">
                {showLineNumbers ? (
                  <span
                    aria-hidden="true"
                    className="select-none border-r border-[#2b3d44] px-3 text-right text-[#566a67]"
                    style={{ minWidth: "2.75rem" }}
                  >
                    {index + 1}
                  </span>
                ) : null}
                <span
                  className="whitespace-pre px-3.5"
                  dangerouslySetInnerHTML={{ __html: line || "&nbsp;" }}
                />
              </span>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}