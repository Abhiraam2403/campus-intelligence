"use client";

import { FormEvent, KeyboardEvent, useEffect, useRef } from "react";

interface ChatInputProps {
  value: string;
  isGenerating: boolean;
  semesterLabel: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
}

export function ChatInput({
  value,
  isGenerating,
  semesterLabel,
  onChange,
  onSubmit,
}: ChatInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, [value]);

  const canSend = value.trim().length > 0 && !isGenerating;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (canSend) {
      onSubmit();
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (canSend) {
        onSubmit();
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="glass-surface flex items-end gap-3 rounded-[22px] px-4 py-3 transition-colors focus-within:border-[var(--border-strong)]">
        <textarea
          ref={textareaRef}
          rows={1}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={`Ask anything for ${semesterLabel}...`}
          aria-label="Ask Campus Intelligence"
          className="max-h-40 min-h-[26px] flex-1 resize-none bg-transparent py-0.5 text-[15px] leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
        />

        <button
          type="submit"
          disabled={!canSend}
          aria-label="Send message"
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all ${
            canSend
              ? "bg-[var(--primary-bg)] text-[var(--primary-text)] hover:bg-[var(--primary-bg-hover)]"
              : "cursor-not-allowed border border-[var(--border-subtle)] bg-transparent text-[var(--text-muted)] opacity-50"
          }`}
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 15 15"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M7.5 12V3M7.5 3L3.5 7M7.5 3L11.5 7"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </form>
  );
}
