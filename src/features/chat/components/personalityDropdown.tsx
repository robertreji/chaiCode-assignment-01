"use client";

import React, { useRef, useEffect } from "react";
import type { PersonalityKey } from "@/src/features/personality";

interface PersonalityDropdownProps {
  isOpen: boolean;
  onToggle: () => void;
  activePersonality: PersonalityKey;
  onSwitch: (personality: PersonalityKey) => void;
}

export function PersonalityDropdown({
  isOpen,
  onToggle,
  activePersonality,
  onSwitch,
}: PersonalityDropdownProps) {
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        if (isOpen) onToggle();
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [isOpen, onToggle]);

  if (!isOpen) return null;

  return (
    <div
      ref={dropdownRef}
      className="absolute left-12 top-0 w-64 bg-neutral-900 border border-neutral-800 rounded-xl shadow-2xl shadow-black/60 animate-fade-in z-50 overflow-hidden"
    >
      <div className="p-3 border-b border-neutral-800">
        <p className="text-[10px] font-semibold text-neutral-500 uppercase tracking-widest">
          Switch Personality
        </p>
      </div>
      <div className="p-2">
        <button
          onClick={() => onSwitch("hitesh_sir")}
          className={`w-full flex items-center gap-3 p-2.5 rounded-lg transition-all duration-200 ${
            activePersonality === "hitesh_sir"
              ? "bg-amber-500/10 border border-amber-500/20"
              : "hover:bg-neutral-800 border border-transparent"
          }`}
        >
          <div className="w-9 h-9 rounded-full overflow-hidden shadow-lg shadow-amber-500/20 flex-shrink-0 border border-neutral-800">
            <img
              src="/profile%20_images/hiteshsir.png"
              alt="Hitesh Sir"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-left flex-1 min-w-0">
            <p className="text-sm font-medium text-neutral-200">Hitesh Sir</p>
            <p className="text-xs text-neutral-500">@chaiaurcode</p>
          </div>
          {activePersonality === "hitesh_sir" && (
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse flex-shrink-0" />
          )}
        </button>

        <button
          onClick={() => onSwitch("piyush_sir")}
          className={`w-full flex items-center gap-3 p-2.5 rounded-lg transition-all duration-200 mt-1 ${
            activePersonality === "piyush_sir"
              ? "bg-violet-500/10 border border-violet-500/20"
              : "hover:bg-neutral-800 border border-transparent"
          }`}
        >
          <div className="w-9 h-9 rounded-full overflow-hidden shadow-lg shadow-violet-500/20 flex-shrink-0 border border-neutral-800">
            <img
              src="/profile%20_images/piyush-garg.png"
              alt="Piyush Sir"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-left flex-1 min-w-0">
            <p className="text-sm font-medium text-neutral-200">Piyush Sir</p>
            <p className="text-xs text-neutral-500">@piyushgargdev</p>
          </div>
          {activePersonality === "piyush_sir" && (
            <span className="w-2 h-2 rounded-full bg-violet-500 animate-pulse flex-shrink-0" />
          )}
        </button>
      </div>
    </div>
  );
}
