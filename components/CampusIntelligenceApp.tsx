"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { AmbientBackground } from "./AmbientBackground";
import { ChatInput } from "./ChatInput";
import { ChatMessages } from "./ChatMessages";
import { Header } from "./Header";
import {
  generateFakeReply,
  INITIAL_RECENT_CHATS,
  SEMESTER_STORAGE_KEY,
  SUGGESTION_CHIPS,
} from "./mock-data";
import { SemesterModal } from "./SemesterModal";
import { Sidebar } from "./Sidebar";
import { SuggestionChips } from "./SuggestionChips";
import { ChatMessage, ChatSession, SemesterNumber } from "./types";

const SEMESTER_EVENT = "campus-intelligence-semester-change";

function parseSemester(raw: string | null): SemesterNumber | null {
  if (!raw) return null;
  const n = Number(raw);
  if (Number.isInteger(n) && n >= 1 && n <= 8) {
    return n as SemesterNumber;
  }
  return null;
}

function subscribeSemester(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(SEMESTER_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(SEMESTER_EVENT, callback);
  };
}

function getSemesterSnapshot(): SemesterNumber | null {
  return parseSemester(window.localStorage.getItem(SEMESTER_STORAGE_KEY));
}

function getSemesterServerSnapshot(): SemesterNumber | null | undefined {
  return undefined;
}

function buildChatTitle(prompt: string): string {
  const clean = prompt.trim().replace(/\s+/g, " ");
  return clean.length > 36 ? `${clean.slice(0, 36)}...` : clean;
}

export function CampusIntelligenceApp() {
  const storedSemester = useSyncExternalStore(
    subscribeSemester,
    getSemesterSnapshot,
    getSemesterServerSnapshot,
  );
  const [modalOverride, setModalOverride] = useState<boolean | null>(null);
  const [isDesktopSidebarOpen, setIsDesktopSidebarOpen] = useState(true);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [chats, setChats] = useState<ChatSession[]>(INITIAL_RECENT_CHATS);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      clearTimers();
    };
  }, [clearTimers]);

  const semester = storedSemester ?? null;
  const isSemesterModalOpen =
    storedSemester === undefined
      ? false
      : modalOverride !== null
        ? modalOverride
        : storedSemester === null;

  const activeChat = useMemo(
    () => chats.find((c) => c.id === activeChatId) ?? null,
    [chats, activeChatId],
  );

  const messages = activeChat?.messages ?? [];
  const hasMessages = messages.length > 0;
  const isStreaming = messages.some((m) => m.phase === "streaming");
  const effectiveSemester: SemesterNumber = semester ?? 4;

  const handleSelectSemester = useCallback((chosen: SemesterNumber) => {
    window.localStorage.setItem(SEMESTER_STORAGE_KEY, String(chosen));
    window.dispatchEvent(new Event(SEMESTER_EVENT));
    setModalOverride(false);
  }, []);

  const handleToggleSidebar = useCallback(() => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setIsDesktopSidebarOpen((open) => !open);
    } else {
      setIsMobileSidebarOpen((open) => !open);
    }
  }, []);

  const handleNewChat = useCallback(() => {
    clearTimers();
    setIsGenerating(false);
    setActiveChatId(null);
    setInputValue("");
  }, [clearTimers]);

  const handleSelectChat = useCallback(
    (chatId: string) => {
      clearTimers();
      setIsGenerating(false);
      setActiveChatId(chatId);
      setInputValue("");
    },
    [clearTimers],
  );

  const updateAssistantMessage = useCallback(
    (
      chatId: string,
      messageId: string,
      updater: (msg: ChatMessage) => ChatMessage,
    ) => {
      setChats((prev) =>
        prev.map((chat) => {
          if (chat.id !== chatId) return chat;
          return {
            ...chat,
            messages: chat.messages.map((m) =>
              m.id === messageId ? updater(m) : m,
            ),
          };
        }),
      );
    },
    [],
  );

  const sendPrompt = useCallback(
    (rawPrompt: string) => {
      const prompt = rawPrompt.trim();
      if (!prompt || isGenerating) return;

      clearTimers();
      setIsGenerating(true);
      setInputValue("");

      const targetSem = semester ?? 4;
      const nowId = Date.now();
      const userMsg: ChatMessage = {
        id: `u-${nowId}`,
        role: "user",
        content: prompt,
        phase: "complete",
      };
      const assistantMsgId = `a-${nowId + 1}`;
      const assistantMsg: ChatMessage = {
        id: assistantMsgId,
        role: "assistant",
        content: "",
        phase: "searching",
      };

      let targetChatId = activeChatId;
      if (!targetChatId) {
        targetChatId = `chat-${nowId}`;
        const newSession: ChatSession = {
          id: targetChatId,
          title: buildChatTitle(prompt),
          semester: targetSem,
          updatedAt: "Just now",
          messages: [userMsg, assistantMsg],
        };
        setChats((prev) => [newSession, ...prev]);
        setActiveChatId(targetChatId);
      } else {
        setChats((prev) =>
          prev.map((chat) =>
            chat.id === targetChatId
              ? {
                  ...chat,
                  updatedAt: "Just now",
                  messages: [...chat.messages, userMsg, assistantMsg],
                }
              : chat,
          ),
        );
      }

      const fullReply = generateFakeReply(prompt, targetSem);
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      const searchDuration = prefersReduced ? 350 : 950;
      const chatIdForReply = targetChatId;

      const searchTimer = window.setTimeout(() => {
        if (prefersReduced) {
          updateAssistantMessage(chatIdForReply, assistantMsgId, (msg) => ({
            ...msg,
            content: fullReply,
            phase: "complete",
          }));
          setIsGenerating(false);
          return;
        }

        const chunks = fullReply.match(/\S+\s*/g) ?? [fullReply];
        let cursor = 0;

        const step = () => {
          cursor = Math.min(cursor + 2, chunks.length);
          const partial = chunks.slice(0, cursor).join("");
          const done = cursor >= chunks.length;

          updateAssistantMessage(chatIdForReply, assistantMsgId, (msg) => ({
            ...msg,
            content: partial,
            phase: done ? "complete" : "streaming",
          }));

          if (done) {
            setIsGenerating(false);
          } else {
            const nextTimer = window.setTimeout(step, 26);
            timersRef.current.push(nextTimer);
          }
        };

        step();
      }, searchDuration);

      timersRef.current.push(searchTimer);
    },
    [activeChatId, clearTimers, isGenerating, semester, updateAssistantMessage],
  );

  return (
    <div className="relative flex h-dvh w-full overflow-hidden bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <AmbientBackground />

      <Sidebar
        isDesktopOpen={isDesktopSidebarOpen}
        isMobileOpen={isMobileSidebarOpen}
        chats={chats}
        activeChatId={activeChatId}
        onNewChat={handleNewChat}
        onSelectChat={handleSelectChat}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      <div className="relative z-10 flex min-w-0 flex-1 flex-col">
        <Header
          semester={semester}
          isSidebarOpen={isDesktopSidebarOpen || isMobileSidebarOpen}
          onToggleSidebar={handleToggleSidebar}
          onOpenSemesterModal={() => setModalOverride(true)}
        />

        <main className="flex min-h-0 flex-1 flex-col overflow-hidden">
          {/* Top spacer centers the input bar before the first message */}
          <div
            aria-hidden="true"
            className={`layout-transition shrink-0 ${
              hasMessages ? "grow-0" : "grow"
            }`}
          />

          {/* Scrollable conversation area expands smoothly after the first message */}
          <div
            className={`layout-transition min-h-0 overflow-y-auto ${
              hasMessages
                ? "grow opacity-100"
                : "grow-0 overflow-hidden opacity-0"
            }`}
          >
            {hasMessages && (
              <ChatMessages messages={messages} isStreaming={isStreaming} />
            )}
          </div>

          {/* Composer + landing prompt area */}
          <div className="shrink-0 px-4 pb-5 pt-2 sm:px-6 sm:pb-7">
            <div className="mx-auto w-full max-w-2xl">
              {/* Hero & suggestion chips collapse cleanly once chat starts */}
              <div
                className={`layout-transition grid ${
                  hasMessages
                    ? "pointer-events-none grid-rows-[0fr] opacity-0"
                    : "grid-rows-[1fr] opacity-100"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="mb-6 text-center">
                    <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--text-muted)]">
                      {semester
                        ? `SRM Study Companion · Semester ${semester}`
                        : "SRM Study Companion"}
                    </p>
                    <h1 className="mt-2.5 text-2xl font-medium tracking-tight text-[var(--text-primary)] sm:text-3xl">
                      What are we revising today?
                    </h1>
                  </div>

                  <div className="mb-4">
                    <SuggestionChips
                      chips={SUGGESTION_CHIPS}
                      semester={effectiveSemester}
                      onSelectChip={(prompt) => sendPrompt(prompt)}
                    />
                  </div>
                </div>
              </div>

              <ChatInput
                value={inputValue}
                isGenerating={isGenerating}
                semesterLabel={`Semester ${effectiveSemester}`}
                onChange={setInputValue}
                onSubmit={() => sendPrompt(inputValue)}
              />

              <p className="mt-2.5 text-center text-[11px] text-[var(--text-muted)]">
                Campus Intelligence · Preview with sample SRM study material
              </p>
            </div>
          </div>

          {/* Bottom spacer collapses smoothly to slide the bar to the bottom */}
          <div
            aria-hidden="true"
            className={`layout-transition shrink-0 ${
              hasMessages ? "grow-0" : "grow"
            }`}
          />
        </main>
      </div>

      <SemesterModal
        isOpen={isSemesterModalOpen}
        selectedSemester={semester}
        onSelect={handleSelectSemester}
        onClose={semester ? () => setModalOverride(false) : undefined}
      />
    </div>
  );
}
