"use client";

import { MessageContent } from "./MessageContent";
import { ChatMessage } from "./types";

interface MessageBubbleProps {
  message: ChatMessage;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  if (message.role === "user") {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] rounded-2xl border border-[var(--message-user-border)] bg-[var(--message-user-bg)] px-4 py-3 text-[14.5px] leading-relaxed text-[var(--text-primary)] sm:max-w-[75%]">
          <p className="whitespace-pre-wrap">{message.content}</p>
        </div>
      </div>
    );
  }

  const isSearching = message.phase === "searching";
  const isStreaming = message.phase === "streaming";

  return (
    <div className="flex justify-start">
      <div className="w-full rounded-2xl border border-[var(--message-assistant-border)] bg-[var(--message-assistant-bg)] px-5 py-4">
        <div className="mb-2 flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--text-primary)]" />
          <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
            Campus Intelligence
          </span>
        </div>

        {isSearching ? (
          <p className="text-shimmer py-1 text-sm font-medium tracking-wide">
            Searching your material...
          </p>
        ) : (
          <MessageContent content={message.content} isStreaming={isStreaming} />
        )}
      </div>
    </div>
  );
}
