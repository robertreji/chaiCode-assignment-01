"use client";

import React from "react";
import type { PersonalityKey } from "@/src/features/personality";
import { suggestedPrompts } from "../const";
import { ChatInput } from "./chatInput";

interface EmptyStateProps {
  input: string;
  isLoading: boolean;
  activePersonality: PersonalityKey;
  onInputChange: (value: string) => void;
  onSend: (text: string) => void;
  onSwitchPersonality: (p: PersonalityKey) => void;
}

export function EmptyState({
  input,
  isLoading,
  activePersonality,
  onInputChange,
  onSend,
  onSwitchPersonality,
}: EmptyStateProps) {
  const initials = activePersonality === "hitesh_sir" ? "HC" : "PG";
  const name = activePersonality === "hitesh_sir" ? "hitesh sir" : "piyush sir";
  const nextPersonality = activePersonality === "hitesh_sir" ? "piyush_sir" : "hitesh_sir";

  const handleTogglePersonality = () => {
    onSwitchPersonality(nextPersonality);
  };

  return (
    <div className="h-full flex flex-col items-center justify-center px-4 animate-fade-in-up">
      <div className="flex flex-col items-center max-w-2xl mx-auto space-y-6">
        {/* Center Personality Switcher */}
        <button
          onClick={handleTogglePersonality}
          className="group flex flex-col items-center gap-3 focus:outline-none mb-2 cursor-pointer"
          title={`Switch to ${nextPersonality === "hitesh_sir" ? "Hitesh Sir" : "Piyush Sir"}`}
        >
          {/* Avatar Circle */}
          <div
            className={`w-24 h-24 rounded-full overflow-hidden border-2 border-white/60 shadow-lg group-hover:scale-105 group-hover:border-white transition-all duration-300 ${
              activePersonality === "hitesh_sir"
                ? "shadow-amber-500/20 group-hover:shadow-amber-500/30"
                : "shadow-violet-500/20 group-hover:shadow-violet-500/30"
            }`}
          >
            <img
              src={activePersonality === "hitesh_sir" ? "/profile%20_images/hiteshsir.png" : "/profile%20_images/piyush-garg.png"}
              alt={activePersonality === "hitesh_sir" ? "Hitesh Sir" : "Piyush Sir"}
              className="w-full h-full object-cover"
            />
          </div>
          {/* Personality Name */}
          <span className="text-xl font-medium text-neutral-300 group-hover:text-white transition-colors">
            {name}
          </span>
        </button>

        {/* Greeting */}
        <h2 className="text-3xl md:text-4xl font-medium text-neutral-100 tracking-tight">
          Ready when you are.
        </h2>

        {/* Input Bar (Hero) */}
        <div className="w-full max-w-xl mx-auto">
          <ChatInput
            input={input}
            isLoading={isLoading}
            activePersonality={activePersonality}
            onInputChange={onInputChange}
            onSend={onSend}
            variant="hero"
          />
        </div>

        {/* Suggestion Chips */}
        <div className="flex flex-wrap gap-2 justify-center max-w-xl mx-auto">
          {suggestedPrompts[activePersonality].slice(0, 3).map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => onSend(prompt)}
              disabled={isLoading}
              className="flex items-center gap-2 text-sm px-4 py-2 rounded-full border border-neutral-800 bg-transparent hover:bg-neutral-900 text-neutral-300 hover:text-white transition-all duration-200 font-normal disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              <span className="text-neutral-500">
                {idx === 0 ? (
                  <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <rect
                      x="3"
                      y="3"
                      width="18"
                      height="18"
                      rx="2"
                      ry="2"
                    />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <polyline points="21 15 16 10 5 21" />
                  </svg>
                ) : idx === 1 ? (
                  <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
                  </svg>
                ) : (
                  <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
                  </svg>
                )}
              </span>
              {prompt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
