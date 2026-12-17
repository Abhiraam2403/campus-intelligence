"use client";

import { SemesterNumber, SuggestionChip } from "./types";

interface SuggestionChipsProps {
  chips: SuggestionChip[];
  semester: SemesterNumber;
  onSelectChip: (prompt: string) => void;
}

export function SuggestionChips({
  chips,
  semester,
  onSelectChip,
}: SuggestionChipsProps) {
  return (
    <div
      aria-label="Suggested study prompts"
      className="flex flex-wrap items-center justify-center gap-2"
    >
      {chips.map((chip) => (
        <button
          key={chip.id}
          type="button"
          onClick={() => onSelectChip(chip.buildPrompt(semester))}
          className="glass-surface-interactive rounded-full px-3.5 py-1.5 text-xs font-normal text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          {chip.label}
        </button>
      ))}
    </div>
  );
}
