import type { PersonalityKey } from "@/src/features/personality";
import type { ToolStep } from "@/src/features/llm";

/** A single chat message (user or assistant) */
export interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
  steps?: ToolStep[];
  personality?: PersonalityKey;
  timestamp: Date;
}

/** Parsed YouTube embed card */
export interface YTCard {
  type: "video" | "playlist";
  id: string;
  url: string;
}

// Re-export ToolStep for convenience within the chat feature
export type { ToolStep };
