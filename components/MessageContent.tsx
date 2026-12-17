"use client";

import { ReactNode } from "react";

interface MessageContentProps {
  content: string;
  isStreaming: boolean;
}

function renderTokens(text: string, isStreaming: boolean, keyPrefix: string): ReactNode {
  if (!isStreaming) return text;
  const tokens = text.split(/(\s+)/);
  return tokens.map((token, idx) =>
    token ? (
      <span key={`${keyPrefix}-t-${idx}`} className="stream-chunk">
        {token}
      </span>
    ) : null,
  );
}

function renderInline(line: string, isStreaming: boolean, lineKey: string): ReactNode[] {
  const sanitized = isStreaming ? line.replace(/\*{1,2}$/, "") : line;
  const parts = sanitized.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);

  return parts.map((part, idx) => {
    const key = `${lineKey}-p-${idx}`;
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={key} className="font-semibold text-[var(--text-primary)]">
          {renderTokens(part.slice(2, -2), isStreaming, key)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <em key={key} className="italic text-[var(--text-secondary)]">
          {renderTokens(part.slice(1, -1), isStreaming, key)}
        </em>
      );
    }
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={key}
          className="rounded border border-[var(--border-subtle)] bg-[var(--message-code-bg)] px-1.5 py-0.5 font-mono text-[12.5px] text-[var(--text-primary)]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return (
      <span key={key}>{renderTokens(part, isStreaming, key)}</span>
    );
  });
}

export function MessageContent({ content, isStreaming }: MessageContentProps) {
  const lines = content.split("\n");

  let lastNonEmptyIdx = -1;
  for (let i = lines.length - 1; i >= 0; i -= 1) {
    if (lines[i].trim().length > 0) {
      lastNonEmptyIdx = i;
      break;
    }
  }

  return (
    <div className="space-y-2 text-[14.5px] leading-7 text-[#e6e6e6]">
      {lines.map((rawLine, idx) => {
        const line = rawLine.trim();
        const showCursor = isStreaming && idx === lastNonEmptyIdx;
        const cursor = showCursor ? (
          <span className="stream-cursor" aria-hidden="true" />
        ) : null;

        if (!line) {
          return <div key={`sp-${idx}`} className="h-1" />;
        }

        if (line.startsWith("### ")) {
          return (
            <h3
              key={`h-${idx}`}
              className="pt-1 text-[15px] font-semibold tracking-tight text-[var(--text-primary)]"
            >
              {renderInline(line.slice(4), isStreaming, `h-${idx}`)}
              {cursor}
            </h3>
          );
        }

        if (line.startsWith("- ") || line.startsWith("* ")) {
          return (
            <div key={`ul-${idx}`} className="flex items-start gap-2.5 pl-1">
              <span
                aria-hidden="true"
                className="mt-[11px] h-1 w-1 shrink-0 rounded-full bg-[var(--text-secondary)]"
              />
              <p className="flex-1">
                {renderInline(line.slice(2), isStreaming, `ul-${idx}`)}
                {cursor}
              </p>
            </div>
          );
        }

        const numberedMatch = line.match(/^(\d+)\.\s+(.*)$/);
        if (numberedMatch) {
          return (
            <div key={`ol-${idx}`} className="flex items-start gap-2.5 pl-1">
              <span className="mt-0.5 min-w-[16px] shrink-0 font-mono text-xs text-[var(--text-secondary)]">
                {numberedMatch[1]}.
              </span>
              <p className="flex-1">
                {renderInline(numberedMatch[2], isStreaming, `ol-${idx}`)}
                {cursor}
              </p>
            </div>
          );
        }

        return (
          <p key={`p-${idx}`}>
            {renderInline(line, isStreaming, `p-${idx}`)}
            {cursor}
          </p>
        );
      })}

      {isStreaming && lastNonEmptyIdx === -1 && (
        <span className="stream-cursor" aria-hidden="true" />
      )}
    </div>
  );
}
