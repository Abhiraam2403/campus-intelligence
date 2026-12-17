"use client";

import { ChatSession } from "./types";

interface SidebarProps {
  isDesktopOpen: boolean;
  isMobileOpen: boolean;
  chats: ChatSession[];
  activeChatId: string | null;
  onNewChat: () => void;
  onSelectChat: (chatId: string) => void;
  onCloseMobile: () => void;
}

export function Sidebar({
  isDesktopOpen,
  isMobileOpen,
  chats,
  activeChatId,
  onNewChat,
  onSelectChat,
  onCloseMobile,
}: SidebarProps) {
  return (
    <>
      {/* Mobile backdrop overlay */}
      <div
        aria-hidden={!isMobileOpen}
        onClick={onCloseMobile}
        className={`fixed inset-0 z-30 bg-black/70 transition-opacity duration-300 md:hidden ${
          isMobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      {/* Sidebar container: overlay drawer on phones, collapsing rail on desktop */}
      <aside
        aria-label="Chat history"
        className={`glass-surface layout-transition fixed inset-y-0 left-0 z-40 flex h-dvh w-[272px] shrink-0 flex-col overflow-hidden border-y-0 border-l-0 border-r border-[var(--glass-border)] md:static md:z-20 md:h-auto ${
          isMobileOpen
            ? "translate-x-0 pointer-events-auto"
            : "-translate-x-full pointer-events-none"
        } ${
          isDesktopOpen
            ? "md:pointer-events-auto md:w-[272px] md:translate-x-0 md:opacity-100"
            : "md:pointer-events-none md:w-0 md:translate-x-0 md:border-r-0 md:opacity-0"
        }`}
      >
        {/* Fixed-width inner wrapper prevents text wrapping during desktop collapse */}
        <div className="flex h-full w-[272px] flex-col p-4">
          <div className="flex items-center justify-between gap-2 pb-4 md:hidden">
            <span className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Workspace
            </span>
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close sidebar"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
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
          </div>

          <button
            type="button"
            onClick={() => {
              onNewChat();
              onCloseMobile();
            }}
            className="flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-[var(--primary-bg)] px-4 text-sm font-medium text-[var(--primary-text)] transition-colors hover:bg-[var(--primary-bg-hover)]"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M7 2.5V11.5M2.5 7H11.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
            <span>New chat</span>
          </button>

          <div className="mt-6 flex min-h-0 flex-1 flex-col">
            <p className="px-2 pb-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Recent chats
            </p>

            <nav className="flex-1 space-y-1 overflow-y-auto pr-1">
              {chats.map((chat) => {
                const isSelected = chat.id === activeChatId;
                return (
                  <button
                    key={chat.id}
                    type="button"
                    onClick={() => {
                      onSelectChat(chat.id);
                      onCloseMobile();
                    }}
                    className={`w-full rounded-xl px-3 py-2.5 text-left transition-colors ${
                      isSelected
                        ? "bg-[var(--primary-bg)] text-[var(--primary-text)]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--bg-interactive-hover)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <p className="truncate text-[13px] font-medium leading-snug">
                      {chat.title}
                    </p>
                    <p
                      className={`mt-0.5 text-[11px] ${
                        isSelected
                          ? "text-black/65"
                          : "text-[var(--text-muted)]"
                      }`}
                    >
                      Sem {chat.semester} · {chat.updatedAt}
                    </p>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="mt-4 border-t border-[var(--border-subtle)] pt-3 text-[11px] text-[var(--text-muted)]">
            SRM B.Tech Study Companion
          </div>
        </div>
      </aside>
    </>
  );
}
