"use client";

import React from "react";
import type { PersonalityKey } from "@/src/features/personality";
import {
  ChaiIcon,
  PersonalityIcon,
} from "./icons";
import { PersonalityDropdown } from "./personalityDropdown";

interface SidebarProps {
  activePersonality: PersonalityKey;
  personalityDropdownOpen: boolean;
  onClearChat: () => void;
  onTogglePersonalityDropdown: () => void;
  onSwitchPersonality: (p: PersonalityKey) => void;
}

export function Sidebar({
  activePersonality,
  personalityDropdownOpen,
  onClearChat,
  onTogglePersonalityDropdown,
  onSwitchPersonality,
}: SidebarProps) {
  return (
    <aside className="w-[52px] flex flex-col items-center py-4 border-r border-neutral-900 bg-black z-30 flex-shrink-0">
      {/* Brand Logo */}
      <button
        onClick={onClearChat}
        className="w-9 h-9 rounded-lg flex items-center justify-center text-neutral-300 hover:text-white hover:bg-neutral-800/60 transition-all duration-200 mb-1"
        title="Chai & Code Agent"
      >
        <ChaiIcon />
      </button>

      {/* Personality Switcher */}
      <div className="relative mt-1">
        <button
          onClick={onTogglePersonalityDropdown}
          className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 ${
            personalityDropdownOpen
              ? "text-white bg-neutral-800"
              : "text-neutral-400 hover:text-white hover:bg-neutral-800/60"
          }`}
          title="Switch Personality"
        >
          <PersonalityIcon />
        </button>

        <PersonalityDropdown
          isOpen={personalityDropdownOpen}
          onToggle={onTogglePersonalityDropdown}
          activePersonality={activePersonality}
          onSwitch={onSwitchPersonality}
        />
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Bottom: Avatar */}
      <button
        className="w-8 h-8 rounded-full overflow-hidden mb-2 transition-all duration-300 shadow-md border border-neutral-800 hover:border-neutral-700 flex-shrink-0"
        title={
          activePersonality === "hitesh_sir" ? "Hitesh Sir" : "Piyush Sir"
        }
      >
        <img
          src={activePersonality === "hitesh_sir" ? "/profile%20_images/hiteshsir.png" : "/profile%20_images/piyush-garg.png"}
          alt={activePersonality === "hitesh_sir" ? "Hitesh Sir" : "Piyush Sir"}
          className="w-full h-full object-cover"
        />
      </button>
    </aside>
  );
}
