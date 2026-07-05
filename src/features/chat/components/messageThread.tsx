"use client";

import React, { useRef, useEffect } from "react";
import type { PersonalityKey } from "@/src/features/personality";
import type { Message } from "../types";
import { MessageBubble } from "./messageBubble";

interface MessageThreadProps {
  messages: Message[];
  isLoading: boolean;
  activePersonality: PersonalityKey;
  expandedSteps: Record<string, boolean>;
  onToggleStepExpansion: (msgId: string) => void;
}

export function MessageThread({
  messages,
  isLoading,
  activePersonality,
  expandedSteps,
  onToggleStepExpansion,
}: MessageThreadProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-6">
      {messages.map((msg) => (
        <MessageBubble
          key={msg.id}
          msg={msg}
          expandedSteps={expandedSteps}
          onToggleStepExpansion={onToggleStepExpansion}
        />
      ))}

      {/* Loading Indicator */}
      {isLoading && (
        <div className="flex gap-4 justify-start animate-fade-in">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold text-white animate-pulse shadow-md ${
              activePersonality === "hitesh_sir"
                ? "bg-gradient-to-br from-amber-400 to-orange-500 shadow-amber-500/10"
                : "bg-gradient-to-br from-violet-400 to-purple-600 shadow-violet-500/10"
            }`}
          >
            {activePersonality === "hitesh_sir" ? "HC" : "PG"}
          </div>
          <div className="space-y-2">
            <div className="text-[11px] text-neutral-500">
              <span className="font-medium text-neutral-400">
                {activePersonality === "hitesh_sir"
                  ? "Hitesh Choudhary"
                  : "Piyush Garg"}
              </span>
              <span className="ml-2">· thinking...</span>
            </div>
            <div className="flex items-center gap-3 bg-neutral-900/60 border border-neutral-800/60 px-4 py-3 rounded-2xl rounded-bl-md">
              <div className="flex gap-1.5">
                <div className="w-1.5 h-1.5 bg-neutral-400 rounded-full typing-dot" />
                <div className="w-1.5 h-1.5 bg-neutral-400 rounded-full typing-dot" />
                <div className="w-1.5 h-1.5 bg-neutral-400 rounded-full typing-dot" />
              </div>
              <span className="text-xs text-neutral-500 font-medium">
                Analyzing pipeline...
              </span>
            </div>
          </div>
        </div>
      )}

      <div ref={messagesEndRef} />
    </div>
  );
}
