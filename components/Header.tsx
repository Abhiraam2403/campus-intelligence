"use client";

import { SemesterNumber } from "./types";

interface HeaderProps {
  semester: SemesterNumber | null;
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
  onOpenSemesterModal: () => void;
}

export function Header({
  semester,
  isSidebarOpen,
  onToggleSidebar,
  onOpenSemesterModal,
}: HeaderProps) {
  return (
    <header className="relative z-20 flex h-14 shrink-0 items-center justify-between border-b border-[var(--border-subtle)] px-4 sm:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label={isSidebarOpen ? "Collapse sidebar" : "Open sidebar"}
          aria-expanded={isSidebarOpen}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-interactive-hover)] hover:text-[var(--text-primary)]"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <rect
              x="2"
              y="2.5"
              width="12"
              height="11"
              rx="2"
              stroke="currentColor"
              strokeWidth="1.3"
            />
            <path
              d="M6 2.5V13.5"
              stroke="currentColor"
              strokeWidth="1.3"
            />
          </svg>
        </button>

        <div className="flex items-baseline gap-2">
          <span className="text-sm font-medium tracking-tight text-[var(--text-primary)]">
            Campus Intelligence
          </span>
          <span className="hidden text-xs text-[var(--text-muted)] sm:inline">
            SRM
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={onOpenSemesterModal}
        aria-label="Change semester"
        className="flex h-8 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--text-primary)]" />
        <span>{semester ? `Sem ${semester}` : "Select Sem"}</span>
      </button>
    </header>
  );
}
