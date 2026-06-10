"use client";

import clsx from "clsx";
import type { Theme } from "@/types";
import type { AudioState } from "@/hooks/useAudio";
import { PlayIcon, PauseIcon } from "./Icons";

interface Props {
  theme: Theme;
  audioState: AudioState;
  onToggle: () => void;
}

function fmt(s: number) {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${String(sec).padStart(2, "0")}`;
}

export default function PlayerBar({ theme, audioState, onToggle }: Props) {
  const isAy = theme === "ay";
  const { playing, currentTime, duration, trackName } = audioState;
  const pct = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="px-[clamp(18px,4vw,36px)] pt-[clamp(10px,1.5vh,16px)] flex-shrink-0">
      {/* Read-Only Progress track */}
      <div
        className={clsx(
          "w-full h-[3px] rounded-full relative overflow-hidden select-none pointer-events-none",
          isAy ? "bg-[rgba(123,111,255,0.14)]" : "bg-[rgba(184,92,56,0.1)]"
        )}
      >
        <div
          className={clsx("h-full rounded-full transition-[width] duration-200 linear", isAy ? "bg-ay-accent" : "bg-ft-accent")}
          style={{ width: `${pct}%` }}
        />
      </div>

      {/* Controls row */}
      <div className="flex items-center gap-3 mt-3">
        <button
          onClick={onToggle}
          aria-label="Play/Pause"
          className={clsx(
            "w-[clamp(32px,4vw,40px)] h-[clamp(32px,4vw,40px)] rounded-full border-none flex items-center justify-center text-white flex-shrink-0 transition-transform duration-100 hover:scale-110 active:scale-95",
            isAy
              ? "bg-ay-accent shadow-[0_0_14px_rgba(123,111,255,0.4)]"
              : "bg-ft-accent shadow-[0_4px_12px_rgba(184,92,56,0.35)]"
          )}
        >
          {playing ? <PauseIcon className="w-[14px] h-[14px]" /> : <PlayIcon className="w-[14px] h-[14px] ml-[1px]" />}
        </button>
        <span className={clsx("text-[11px] tracking-wide tabular-nums", isAy ? "text-ay-muted" : "text-ft-muted")}>
          {fmt(currentTime)} / {duration ? fmt(duration) : "0:00"}
        </span>
        <span className={clsx("text-[10px] tracking-wider truncate max-w-[200px] opacity-50 select-none", isAy ? "text-ay-muted" : "text-ft-muted")}>
          {trackName || ""}
        </span>
      </div>
    </div>
  );
}
