"use client";

import React, { useRef } from "react";
import type { PersonalityKey } from "@/src/features/personality";

interface ChatInputProps {
  input: string;
  isLoading: boolean;
  activePersonality: PersonalityKey;
  onInputChange: (value: string) => void;
  onSend: (text: string) => void;
  /** "hero" variant for the empty state, "footer" variant for the bottom bar */
  variant?: "hero" | "footer";
}

export function ChatInput({
  input,
  isLoading,
  activePersonality,
  onInputChange,
  onSend,
  variant = "footer",
}: ChatInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSend(input);
  };

  const isHero = variant === "hero";

  return (
    <form onSubmit={handleSubmit} className={isHero ? "relative" : "max-w-3xl mx-auto"}>
      <div
        className={`flex items-center mb-4 bg-neutral-900   rounded-full input-glow transition-all duration-300 hover:border-neutral-700 focus-within:border-neutral-600 ${
          isHero ? "px-4 py-3" : "px-4 py-2.5"
        }`}
      >
        {/* Input */}
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => onInputChange(e.target.value)}
          disabled={isLoading}
          placeholder={
            isHero
              ? "Ask anything"
              : `Ask ${activePersonality === "hitesh_sir" ? "Hitesh Sir" : "Piyush Sir"} a question...`
          }
          className="flex-1 bg-transparent text-sm text-neutral-100 placeholder-neutral-500 focus:outline-none px-3 disabled:opacity-60"
        />

        {/* Send / Action Buttons */}
        {isHero && !input.trim() ? (
          <button
            type="button"
            className="flex-shrink-0 w-8 h-8 rounded-full bg-white text-black flex items-center justify-center hover:bg-neutral-200 transition-all"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
              <rect x="3" y="9" width="3" height="6" rx="1" />
              <rect x="8" y="5" width="3" height="14" rx="1" />
              <rect x="13" y="7" width="3" height="10" rx="1" />
              <rect x="18" y="3" width="3" height="18" rx="1" />
            </svg>
          </button>
        ) : (
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className={`flex-shrink-0 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed ${
              isHero ? "w-8 h-8" : "w-7 h-7"
            } ${
              activePersonality === "hitesh_sir"
                ? "bg-amber-500 hover:bg-amber-400 text-white"
                : "bg-violet-500 hover:bg-violet-400 text-white"
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              className={`fill-current rotate-45 -translate-x-0.5 -translate-y-0.5 ${
                isHero ? "w-4 h-4" : "w-3.5 h-3.5"
              }`}
            >
              <path d="M2,21L23,12L2,3V10L17,12L2,14V21Z" />
            </svg>
          </button>
        )}
      </div>
    </form>
  );
}
