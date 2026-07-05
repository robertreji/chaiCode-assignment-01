"use client";

import React from "react";
import type { PersonalityKey } from "@/src/features/personality";
import type { PersonaData } from "@/src/features/personality";
import { CloseIcon } from "./icons";

interface InfoPanelProps {
  isOpen: boolean;
  activePersonality: PersonalityKey;
  activePersonaData: PersonaData;
  onClose: () => void;
}

export function InfoPanel({
  isOpen,
  activePersonality,
  activePersonaData,
  onClose,
}: InfoPanelProps) {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 z-40"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="fixed right-0 top-0 bottom-0 w-80 glass-panel border-l border-neutral-800 z-50 flex flex-col animate-slide-in-right overflow-hidden">
        {/* Panel Header */}
        <div className="flex items-center justify-between p-4 border-b border-neutral-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 shadow-lg border border-neutral-800">
              <img
                src={activePersonality === "hitesh_sir" ? "/profile%20_images/hiteshsir.png" : "/profile%20_images/piyush-garg.png"}
                alt={activePersonality === "hitesh_sir" ? "Hitesh Sir" : "Piyush Sir"}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="font-semibold text-sm text-neutral-100">
                {activePersonality === "hitesh_sir"
                  ? "Hitesh Sir"
                  : "Piyush Sir"}
              </p>
              <p className="text-xs text-neutral-500">
                {activePersonality === "hitesh_sir"
                  ? "@chaiaurcode"
                  : "@piyushgargdev"}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-neutral-400 hover:text-white hover:bg-neutral-800 transition-all cursor-pointer"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Panel Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-5">
          {/* Profile Summary */}
          <section className="space-y-3">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-neutral-500">
              Profile Summary
            </h3>
            <div className="bg-neutral-900/60 rounded-xl p-4 border border-neutral-800/60 space-y-3">
              <div>
                <p className="text-[10px] text-neutral-500 uppercase font-semibold">
                  Focus Areas
                </p>
                <div className="flex flex-wrap gap-1 mt-1.5">
                  {activePersonaData.profile.focus.map(
                    (f: string, i: number) => (
                      <span
                        key={i}
                        className="text-[10px] px-2 py-0.5 rounded-md bg-neutral-800 border border-neutral-700 text-neutral-300 font-medium"
                      >
                        {f}
                      </span>
                    )
                  )}
                </div>
              </div>

              <div>
                <p className="text-[10px] text-neutral-500 uppercase font-semibold">
                  Bio
                </p>
                <p className="text-xs text-neutral-300 leading-relaxed mt-0.5">
                  {activePersonaData.profile.bio}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <div className="bg-neutral-950/40 p-2.5 rounded-lg border border-neutral-800/50">
                  <p className="text-[9px] text-neutral-500 uppercase font-semibold">
                    Subscribers
                  </p>
                  <p className="text-sm font-bold text-neutral-200 mt-0.5">
                    {activePersonaData.channelDetails.channels[0].subscribers}
                  </p>
                </div>
                <div className="bg-neutral-950/40 p-2.5 rounded-lg border border-neutral-800/50">
                  <p className="text-[9px] text-neutral-500 uppercase font-semibold">
                    Videos
                  </p>
                  <p className="text-sm font-bold text-neutral-200 mt-0.5">
                    {activePersonaData.channelDetails.channels[0].videos}
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-neutral-800/60">
                <p className="text-[10px] text-neutral-500 uppercase font-semibold">
                  Channels
                </p>
                {activePersonaData.channelDetails.channels.map(
                  (ch, idx: number) => (
                    <a
                      key={idx}
                      href={ch.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between text-xs text-neutral-300 hover:text-amber-400 mt-1.5 p-2 rounded-lg bg-neutral-950/30 hover:bg-neutral-950/60 border border-neutral-800 transition-all"
                    >
                      <span>{ch.name}</span>
                      <span className="text-[10px] text-neutral-500 font-medium">
                        Visit ↗
                      </span>
                    </a>
                  )
                )}
              </div>
            </div>
          </section>

          {/* Capabilities */}
          <section className="space-y-3">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-neutral-500">
              Agent Capabilities
            </h3>
            <div className="bg-neutral-900/40 rounded-xl p-4 border border-neutral-800/40 space-y-2.5">
              <div className="flex items-start gap-2.5">
                <span className="text-amber-500 mt-0.5 text-sm">⚙</span>
                <span className="text-xs text-neutral-400 leading-relaxed">
                  Resolves YouTube channel handles to search uploads
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="text-amber-500 mt-0.5 text-sm">⚙</span>
                <span className="text-xs text-neutral-400 leading-relaxed">
                  Fetches playlists from YouTube Data API v3
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="text-amber-500 mt-0.5 text-sm">⚙</span>
                <span className="text-xs text-neutral-400 leading-relaxed">
                  Finds specific video content and uploads list
                </span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
