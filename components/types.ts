export type SemesterNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export type MessagePhase = "complete" | "searching" | "streaming";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  phase?: MessagePhase;
}

export interface ChatSession {
  id: string;
  title: string;
  semester: SemesterNumber;
  updatedAt: string;
  messages: ChatMessage[];
}

export interface SuggestionChip {
  id: string;
  label: string;
  buildPrompt: (semester: SemesterNumber) => string;
}
