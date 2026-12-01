"use client";

import { useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";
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
    if (groups.comment) return `<span class="italic text-[#7C8794]">${match}</span>`;
    if (groups.string || groups.char) return `<span class="text-[#9CC7A8]">${match}</span>`;
    if (groups.annotation) return `<span class="text-[#D8B77C]">${match}</span>`;
    if (groups.number) return `<span class="text-[#D9A45B]">${match}</span>`;
    if (groups.word) {
      if (JAVA_KEYWORDS.includes(match)) return `<span class="text-[#8FB6E0]">${match}</span>`;
      if (/^[A-Z]/.test(match)) return `<span class="text-[#7FD1C8]">${match}</span>`;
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
    <div
      className={cn(
        "overflow-hidden rounded-lg border border-[#1F2A36] bg-[#17212B]",
        className
      )}
    >
      <div className="flex items-center justify-between gap-3 border-b border-[#243240] px-3.5 py-2">
        <span className="font-mono text-xs text-[#93A2B3]">{title ?? "Java"}</span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Salin kode ke clipboard"
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#2E3D4C] px-2 py-1 text-xs font-medium text-[#C7D2DE] transition-colors hover:bg-[#1E2A36]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" aria-hidden="true" /> Tersalin
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" /> Salin
            </>
          )}
        </button>
      </div>
      <div className="overflow-auto" style={maxHeight ? { maxHeight } : undefined}>
        <pre className="min-w-full text-[13px] leading-[1.7]">
          <code className="block font-mono text-[#E3E9F0]">
            {highlighted.map((line, index) => (
              <span key={index} className="flex">
                {showLineNumbers ? (
                  <span
                    aria-hidden="true"
                    className="select-none border-r border-[#243240] px-3 text-right text-[#5A6878]"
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
