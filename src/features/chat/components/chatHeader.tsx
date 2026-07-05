"use client";

import React from "react";
import type { PersonalityKey } from "@/src/features/personality";
import { ChevronDownIcon } from "./icons";

interface ChatHeaderProps {
  isEmptyState: boolean;
  onTogglePersonalityDropdown: () => void;
  onClearChat: () => void;
}

export function ChatHeader({
  isEmptyState,
  onTogglePersonalityDropdown,
  onClearChat,
}: ChatHeaderProps) {
  return (
    <header className="h-12 flex items-center justify-between px-4 flex-shrink-0 select-none">
      <div className="flex items-center gap-2">
        <span className="text-base font-semibold text-neutral-100">
          Chai & Code
        </span>
        <button
          onClick={onTogglePersonalityDropdown}
          className="flex items-center gap-1 text-neutral-400 hover:text-neutral-200 transition-colors"
        >
          <ChevronDownIcon />
        </button>
      </div>

      {!isEmptyState && (
        <button
          onClick={onClearChat}
          className="px-3 py-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 text-xs text-neutral-400 hover:text-neutral-200 transition-all font-medium cursor-pointer"
        >
          Reset Chat
        </button>
      )}
    </header>
  );
}
