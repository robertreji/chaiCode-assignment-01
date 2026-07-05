"use client";

import React, { useState } from "react";
import { LLM } from "@/src/features/llm";
import { getPersonaData } from "@/src/features/personality";
import type { PersonalityKey } from "@/src/features/personality";
import type { Message } from "../types";
import { suggestedPrompts } from "../const";
import { Sidebar } from "./sidebar";
import { ChatHeader } from "./chatHeader";
import { EmptyState } from "./emptyState";
import { MessageThread } from "./messageThread";
import { ChatInput } from "./chatInput";
import { InfoPanel } from "./infoPanel";

export function ChatPage() {
  const [activePersonality, setActivePersonality] =
    useState<PersonalityKey>("hitesh_sir");
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [expandedSteps, setExpandedSteps] = useState<Record<string, boolean>>(
    {}
  );
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [personalityDropdownOpen, setPersonalityDropdownOpen] = useState(false);

  const activePersonaData = getPersonaData(activePersonality);
  const isEmptyState = messages.length === 0;

  // ─── Handlers ───

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      text: textToSend,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const result = await LLM(textToSend, activePersonality);

      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        text:
          result?.text ||
          "Bhai lagta hai kuch issue ho gaya. Dobara try karo na!",
        steps: result?.steps || [],
        personality: activePersonality,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (error) {
      console.error("Error communicating with agent:", error);
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        text: "Are yaar, error aa gaya! Make sure your OpenAI and YouTube API keys are configured correctly.",
        personality: activePersonality,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleStepExpansion = (msgId: string) => {
    setExpandedSteps((prev) => ({
      ...prev,
      [msgId]: !prev[msgId],
    }));
  };

  const clearChat = () => {
    setMessages([]);
  };

  const switchPersonality = (p: PersonalityKey) => {
    setActivePersonality(p);
    clearChat();
    setPersonalityDropdownOpen(false);
  };

  // ─── Render ───

  return (
    <div className="flex h-screen w-screen bg-black text-neutral-100 overflow-hidden">
      {/* Slim Icon Sidebar */}
      <Sidebar
        activePersonality={activePersonality}
        personalityDropdownOpen={personalityDropdownOpen}
        onClearChat={clearChat}
        onTogglePersonalityDropdown={() =>
          setPersonalityDropdownOpen(!personalityDropdownOpen)
        }
        onSwitchPersonality={switchPersonality}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-h-0 h-full bg-black relative overflow-hidden">
        {/* Top Header Bar */}
        <ChatHeader
          isEmptyState={isEmptyState}
          onTogglePersonalityDropdown={() =>
            setPersonalityDropdownOpen(!personalityDropdownOpen)
          }
          onClearChat={clearChat}
        />

        {/* Chat / Empty State */}
        <div className="flex-1 min-h-0 overflow-y-auto relative">
          {isEmptyState ? (
            <EmptyState
              input={input}
              isLoading={isLoading}
              activePersonality={activePersonality}
              onInputChange={setInput}
              onSend={handleSendMessage}
              onSwitchPersonality={switchPersonality}
            />
          ) : (
            <MessageThread
              messages={messages}
              isLoading={isLoading}
              activePersonality={activePersonality}
              expandedSteps={expandedSteps}
              onToggleStepExpansion={toggleStepExpansion}
            />
          )}
        </div>

        {/* Bottom Input Bar (when messages exist) */}
        {!isEmptyState && (
          <footer className="border-t border-neutral-900 p-4 space-y-3 select-none bg-black">
            {/* Suggestion Chips */}
            <div className="flex flex-wrap gap-2 justify-center max-w-3xl mx-auto">
              {suggestedPrompts[activePersonality].map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(prompt)}
                  disabled={isLoading}
                  className="text-[11px] px-3 py-1.5 rounded-full border border-neutral-800 bg-transparent hover:bg-neutral-900 text-neutral-400 hover:text-neutral-200 transition-all font-medium disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input */}
            <ChatInput
              input={input}
              isLoading={isLoading}
              activePersonality={activePersonality}
              onInputChange={setInput}
              onSend={handleSendMessage}
              variant="footer"
            />
          </footer>
        )}
      </main>

      {/* Slide-out Info Panel */}
      <InfoPanel
        isOpen={sidebarOpen}
        activePersonality={activePersonality}
        activePersonaData={activePersonaData}
        onClose={() => setSidebarOpen(false)}
      />
    </div>
  );
}
