"use client";

import React from "react";
import type { Message, ToolStep } from "../types";
import { getYoutubeCards } from "../utils/youtubeParser";

interface MessageBubbleProps {
  msg: Message;
  expandedSteps: Record<string, boolean>;
  onToggleStepExpansion: (msgId: string) => void;
}

export function MessageBubble({
  msg,
  expandedSteps,
  onToggleStepExpansion,
}: MessageBubbleProps) {
  const ytCards = msg.role === "assistant" ? getYoutubeCards(msg.text) : [];

  return (
    <div
      className={`flex gap-4 animate-fade-in-up ${
        msg.role === "user" ? "justify-end" : "justify-start"
      }`}
    >
      {/* Assistant Avatar */}
      {msg.role === "assistant" && (
        <div
          className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0 mt-0.5 shadow-md border border-neutral-800"
        >
          <img
            src={msg.personality === "hitesh_sir" ? "/profile%20_images/hiteshsir.png" : "/profile%20_images/piyush-garg.png"}
            alt={msg.personality === "hitesh_sir" ? "Hitesh Sir" : "Piyush Sir"}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Message Content */}
      <div
        className={`flex-1 max-w-2xl space-y-2 ${
          msg.role === "user" ? "flex flex-col items-end" : ""
        }`}
      >
        {/* Name + Time */}
        <div className="flex items-center gap-2 text-[11px] text-neutral-500">
          <span className="font-medium text-neutral-400">
            {msg.role === "user"
              ? "You"
              : msg.personality === "hitesh_sir"
              ? "Hitesh Choudhary"
              : "Piyush Garg"}
          </span>
          <span>·</span>
          <span>
            {msg.timestamp.toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        </div>

        {/* Text Bubble */}
        <div
          className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
            msg.role === "user"
              ? "bg-neutral-800 text-neutral-100 rounded-br-md"
              : "bg-neutral-900/60 border border-neutral-800/60 text-neutral-200 rounded-bl-md"
          }`}
        >
          <p className="whitespace-pre-wrap">{msg.text}</p>
        </div>

        {/* YouTube Rich Cards */}
        {ytCards.length > 0 && (
          <div className="grid grid-cols-1 gap-3 pt-2 w-full">
            {ytCards.map((card, idx) => (
              <div
                key={idx}
                className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden hover:border-neutral-700 transition-all duration-300 flex flex-col md:flex-row shadow-lg shadow-black/20 group"
              >
                {/* Left Thumbnail Overlay */}
                <div className="relative md:w-44 bg-neutral-950 flex items-center justify-center flex-shrink-0 aspect-video md:aspect-auto select-none border-r border-neutral-800/60">
                  {card.type === "video" ? (
                    <img
                      src={`https://img.youtube.com/vi/${card.id}/0.jpg`}
                      alt="YouTube Thumbnail"
                      className="object-cover w-full h-full opacity-80 group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-neutral-900 to-neutral-950 p-4">
                      <div className="text-3xl">📁</div>
                      <span className="text-[10px] uppercase tracking-wider font-bold text-neutral-500 mt-2">
                        Playlist Folder
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                    <span className="w-10 h-10 rounded-full bg-red-600/90 text-white flex items-center justify-center font-bold text-sm shadow-md group-hover:scale-110 transition-transform">
                      ▶
                    </span>
                  </div>
                </div>

                {/* Right Content */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider border ${
                        card.type === "playlist"
                          ? "bg-amber-500/10 border-amber-500/20 text-amber-500"
                          : "bg-red-500/10 border-red-500/20 text-red-400"
                      }`}
                    >
                      {card.type === "playlist"
                        ? "YouTube Playlist"
                        : "YouTube Video"}
                    </span>
                    <h4 className="font-semibold text-sm text-neutral-200 group-hover:text-white mt-1.5 line-clamp-1">
                      {card.type === "playlist"
                        ? "Click to open YouTube playlist"
                        : "Click to watch YouTube video"}
                    </h4>
                    <p className="text-xs text-neutral-500 font-mono mt-0.5 break-all">
                      ID: {card.id}
                    </p>
                  </div>
                  <div className="flex items-center justify-between">
                    <a
                      href={card.url}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3.5 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-xs font-semibold text-neutral-200 transition-colors flex items-center space-x-1.5"
                    >
                      <span>Open on YouTube</span>
                      <span className="text-[10px]">↗</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Agent Thought Process Trace */}
        {msg.role === "assistant" && msg.steps && msg.steps.length > 0 && (
          <div className="pt-1.5 select-none w-full">
            <div className="border border-neutral-800/80 bg-neutral-900/30 rounded-xl overflow-hidden transition-all duration-300">
              <button
                onClick={() => onToggleStepExpansion(msg.id)}
                className="w-full flex items-center justify-between px-3.5 py-2 text-xs text-neutral-400 hover:text-neutral-200 hover:bg-neutral-900/20 transition-all font-medium cursor-pointer"
              >
                <div className="flex items-center space-x-2">
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                  </span>
                  <span>
                    View Thought Process ({msg.steps.length} Steps)
                  </span>
                </div>
                <span
                  className={`transform transition-transform duration-300 ${
                    expandedSteps[msg.id] ? "rotate-180" : "rotate-0"
                  }`}
                >
                  ▼
                </span>
              </button>

              {expandedSteps[msg.id] && (
                <div className="px-4 py-3 border-t border-neutral-800/60 bg-neutral-950/60 space-y-3 max-h-80 overflow-y-auto">
                  <div className="relative border-l border-neutral-800 pl-4 space-y-4">
                    {msg.steps.map((step: ToolStep, idx: number) => {
                      let stepBadgeColor =
                        "bg-blue-500/10 text-blue-400 border-blue-500/20";
                      let stepIcon = "💭";
                      if (step.STEP === "TOOL_REQUEST") {
                        stepBadgeColor =
                          "bg-amber-500/10 text-amber-400 border-amber-500/20";
                        stepIcon = "⚙️";
                      } else if (step.STEP === "TOOL_OUTPUT") {
                        stepBadgeColor =
                          "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
                        stepIcon = "📥";
                      } else if (step.STEP === "OUTPUT") {
                        stepBadgeColor =
                          "bg-rose-500/10 text-rose-400 border-rose-500/20";
                        stepIcon = "✨";
                      }

                      return (
                        <div key={idx} className="relative group">
                          {/* Status Dot */}
                          <div
                            className={`absolute -left-[21px] w-2.5 h-2.5 rounded-full border border-neutral-950 ${
                              step.STEP === "TOOL_REQUEST"
                                ? "bg-amber-500"
                                : step.STEP === "TOOL_OUTPUT"
                                ? "bg-emerald-500"
                                : "bg-indigo-500"
                            }`}
                          />

                          <div className="space-y-1">
                            <div className="flex items-center space-x-2">
                              <span className="text-xs font-semibold text-neutral-300">
                                {stepIcon} {step.STEP}
                              </span>
                              <span
                                className={`text-[9px] font-bold border px-1.5 py-0.5 rounded-full uppercase tracking-wider ${stepBadgeColor}`}
                              >
                                {step.STEP}
                              </span>
                            </div>

                            {step.TEXT && (
                              <p className="text-xs text-neutral-400 leading-relaxed font-sans">
                                {step.TEXT}
                              </p>
                            )}

                            {step.FUNCTION_NAME && (
                              <div className="bg-neutral-900 border border-neutral-800 p-2 rounded-lg mt-1 font-mono text-[10px] text-amber-400">
                                <span className="text-indigo-400 font-semibold">
                                  call{" "}
                                </span>
                                {step.FUNCTION_NAME}(
                                <span className="text-emerald-400">
                                  {JSON.stringify(step.PARAMS || {})}
                                </span>
                                )
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* User Avatar */}
      {msg.role === "user" && (
        <div className="w-8 h-8 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center flex-shrink-0 text-xs font-bold text-neutral-200 mt-0.5">
          ME
        </div>
      )}
    </div>
  );
}
