"use client";

import { useEffect } from "react";
import { SemesterNumber } from "./types";

interface SemesterModalProps {
  isOpen: boolean;
  selectedSemester: SemesterNumber | null;
  onSelect: (semester: SemesterNumber) => void;
  onClose?: () => void;
}

const SEMESTERS: SemesterNumber[] = [1, 2, 3, 4, 5, 6, 7, 8];

export function SemesterModal({
  isOpen,
  selectedSemester,
  onSelect,
  onClose,
}: SemesterModalProps) {
  useEffect(() => {
    if (!isOpen || !selectedSemester || !onClose) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, selectedSemester, onClose]);

  const canDismiss = selectedSemester !== null && Boolean(onClose);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-hidden={!isOpen}
      aria-labelledby="semester-modal-title"
      inert={!isOpen}
      onClick={() => {
        if (isOpen && canDismiss && onClose) onClose();
      }}
      className={`modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-200 ${
        isOpen
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0"
      }`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`glass-surface w-full max-w-[380px] rounded-2xl p-6 transition-all duration-200 sm:p-7 ${
          isOpen ? "scale-100 opacity-100" : "scale-[0.97] opacity-0"
        }`}
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--text-muted)]">
              SRMIST Profile
            </p>
            <h2
              id="semester-modal-title"
              className="mt-1.5 text-lg font-medium tracking-tight text-[var(--text-primary)]"
            >
              Which semester are you in?
            </h2>
          </div>

          {canDismiss && onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close semester selector"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 3L11 11M11 3L3 11"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          )}
        </div>

        <div className="grid grid-cols-4 gap-2.5">
          {SEMESTERS.map((sem) => {
            const isSelected = selectedSemester === sem;
            return (
              <button
                key={sem}
                type="button"
                onClick={() => onSelect(sem)}
                className={`flex h-12 items-center justify-center rounded-xl border text-sm font-medium transition-all ${
                  isSelected
                    ? "border-[var(--primary-bg)] bg-[var(--primary-bg)] text-[var(--primary-text)]"
                    : "border-[var(--border-subtle)] bg-transparent text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-interactive-hover)]"
                }`}
              >
                {sem}
              </button>
            );
          })}
        </div>

        <p className="mt-5 text-xs leading-relaxed text-[var(--text-secondary)]">
          Tailors syllabus units, PYQs, and exam weightage to your semester.
        </p>
      </div>
    </div>
  );
}
