"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import clsx from "clsx";
import { AnimatePresence } from "framer-motion";
import { HeartIcon, LetterIcon } from "./Icons";
import PlayerBar from "./PlayerBar";
import LyricLine from "./LyricLine";
import RomanticReplay from "./RomanticReplay";
import LetterOverlay from "./LetterOverlay";
import { useAudio } from "@/hooks/useAudio";
import { useLyricSync } from "@/hooks/useLyricSync";
import type { SongData, LyricLine as LyricLineType } from "@/types";

interface Props {
  song: SongData;
  isActive: boolean;
}

export default function Panel({ song, isActive }: Props) {
  const isAy = song.theme === "ay";
  const [showReplay, setShowReplay] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // ── audio ──
  const { state: audioState, load, toggle, seekRel } = useAudio();

  // ── lyrics ──
  const lines = song.lines;

  // ── lyric sync ──
  const { activeIdx, getState } = useLyricSync(lines, audioState.currentTime);

  // ── auto-load mp3 from /public ──
  useEffect(() => {
    load(song.mp3, song.title);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [song.mp3]);

  // ── keyboard shortcuts (only when panel is active) ──
  useEffect(() => {
    if (!isActive) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === " ") { e.preventDefault(); toggle(); }
      if (e.key === "ArrowUp")   seekRel(-5);
      if (e.key === "ArrowDown") seekRel(5);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isActive, toggle, seekRel]);

  // ── build rendered list ──
  const rendered: Array<{ type: "section"; text: string } | { type: "line"; line: LyricLineType; idx: number }> = [];
  let lyricIdx = 0;
  for (const item of lines) {
    if (item.section) rendered.push({ type: "section", text: item.section });
    rendered.push({ type: "line", line: item, idx: lyricIdx++ });
  }

  return (
    <div
      className={clsx(
        "w-[100vw] h-dvh flex-shrink-0 relative overflow-hidden flex flex-col",
        isAy ? "bg-ay-bg" : "bg-ft-bg"
      )}
    >
      {/* ── atmosphere ── */}
      {!showReplay && isAy && <AyAtmosphere />}
      {!showReplay && !isAy && <FtAtmosphere />}

      {/* ── inner ── */}
      <div className={clsx(
        "relative z-10 flex flex-col h-full w-full min-h-0 overflow-hidden",
        showReplay && "hidden"
      )}>

        {/* header */}
        <div className="flex items-start gap-4 px-[clamp(18px,4vw,36px)] pt-[clamp(18px,3vh,32px)] flex-shrink-0">
          {/* album art (static, non-clickable) */}
          <div
            className={clsx(
              "w-[clamp(56px,8vw,76px)] h-[clamp(56px,8vw,76px)] rounded-[10px] flex-shrink-0 overflow-hidden relative",
              isAy
                ? "shadow-[0_0_24px_rgba(79,63,255,0.22)]"
                : "shadow-[0_4px_18px_rgba(26,15,8,0.14)]"
            )}
          >
            <Image src={song.art} alt={`${song.title} art`} fill className="object-cover" unoptimized />
          </div>

          <div className="flex-1 min-w-0">
            <h1 className={clsx(
              "font-cormorant italic font-light leading-[1.1] tracking-[-0.02em]",
              "text-[clamp(20px,3.2vw,32px)]",
              isAy ? "text-ay-text" : "text-ft-text"
            )}>
              {song.title}
            </h1>
            <p className={clsx(
              "text-[clamp(9px,1.1vw,11px)] tracking-[0.13em] uppercase mt-1",
              isAy ? "text-ay-muted" : "text-ft-muted"
            )}>
              {song.artist}
            </p>
          </div>

          {/* Love Replay & Letter Buttons */}
          <div className="flex gap-2 flex-wrap items-center mt-1 flex-shrink-0 self-center">
            <button
              onClick={() => setShowReplay(true)}
              className={clsx(
                "flex items-center gap-1 px-3 py-1.5 rounded-full text-[9px] tracking-wider uppercase font-medium transition-all duration-300 hover:scale-105 active:scale-95 shadow-sm",
                isAy
                  ? "bg-gradient-to-r from-purple-600/80 to-indigo-600/80 text-white border border-purple-400/20"
                  : "bg-gradient-to-r from-amber-700/80 to-orange-700/80 text-white border border-orange-600/20"
              )}
            >
              <HeartIcon className="w-3 h-3" />
              <span>Replay</span>
            </button>

            <button
              onClick={() => setShowLetter(true)}
              className={clsx(
                "flex items-center gap-1 px-3 py-1.5 rounded-full text-[9px] tracking-wider uppercase font-medium transition-all duration-300 hover:scale-105 active:scale-95 shadow-sm",
                isAy
                  ? "bg-[rgba(123,111,255,0.15)] border border-[rgba(123,111,255,0.35)] text-ay-text hover:bg-[rgba(123,111,255,0.25)]"
                  : "bg-[rgba(184,92,56,0.1)] border border-[rgba(184,92,56,0.3)] text-ft-text hover:bg-[rgba(184,92,56,0.18)]"
              )}
            >
              <LetterIcon className="w-3 h-3" />
              <span>Letter</span>
            </button>
          </div>
        </div>

        {/* player */}
        <PlayerBar
          theme={song.theme}
          audioState={audioState}
          onToggle={toggle}
        />

        {/* divider */}
        <div className={clsx(
          "mx-[clamp(18px,4vw,36px)] my-[clamp(8px,1.4vh,16px)] h-px flex-shrink-0",
          isAy ? "bg-[rgba(123,111,255,0.12)]" : "bg-[rgba(184,92,56,0.1)]"
        )} />

        {/* lyrics */}
        {!showReplay && (
          <div className={clsx(
            "flex-1 overflow-y-auto pb-[clamp(60px,8vh,90px)] px-[clamp(18px,4vw,36px)] lyric-scroll",
            isAy ? "ay-scroll" : "ft-scroll"
          )}>
            {rendered.map((item, ri) => {
              if (item.type === "section") {
                return (
                  <span key={`sec-${ri}`} className={clsx(
                    "block text-[9.5px] tracking-[0.18em] uppercase mt-[clamp(16px,2.5vh,26px)] mb-2 font-medium",
                    isAy ? "text-ay-muted" : "text-ft-muted"
                  )}>
                    {item.text}
                  </span>
                );
              }
              return (
                <LyricLine
                  key={`line-${item.idx}`}
                  text={item.line.text}
                  italic={item.line.italic}
                  lineState={getState(item.idx)}
                  theme={song.theme}
                />
              );
            })}
          </div>
        )}
      </div>

      {mounted && typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          {showReplay && (
            <RomanticReplay
              song={song}
              isActive={isActive}
              audioState={audioState}
              onToggleMusic={toggle}
              onClose={() => setShowReplay(false)}
            />
          )}
        </AnimatePresence>,
        document.body
      )}

      {mounted && typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          {showLetter && (
            <LetterOverlay
              song={song}
              onClose={() => setShowLetter(false)}
            />
          )}
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
}

/* ─── ATMOSPHERE COMPONENTS ─── */
function AyAtmosphere() {
  return (
    <>
      <div className="orb orb-1 absolute w-[380px] h-[380px] rounded-full pointer-events-none z-0 bg-[rgba(79,63,255,0.16)] -top-24 -left-20 blur-[90px]" />
      <div className="orb orb-2 absolute w-[240px] h-[240px] rounded-full pointer-events-none z-0 bg-[rgba(160,140,255,0.11)] bottom-[8%] right-[4%] blur-[90px]" />
      <div className="orb orb-3 absolute w-[180px] h-[180px] rounded-full pointer-events-none z-0 bg-[rgba(100,80,255,0.09)] top-[38%] left-[25%] blur-[90px]" />
    </>
  );
}

function FtAtmosphere() {
  const petals = Array.from({ length: 22 }, (_, i) => ({
    key: i,
    left:     `${Math.random() * 100}%`,
    width:    `${4 + Math.random() * 5}px`,
    height:   `${11 + Math.random() * 14}px`,
    duration: `${9 + Math.random() * 14}s`,
    delay:    `${-Math.random() * 22}s`,
    opacity:  0.3 + Math.random() * 0.4,
  }));

  return (
    <>
      {petals.map(p => (
        <div
          key={p.key}
          className="petal absolute rounded-[50%_50%_50%_50%_/_60%_60%_40%_40%] bg-[rgba(184,92,56,0.18)] pointer-events-none z-0"
          style={{
            left: p.left,
            width: p.width,
            height: p.height,
            animationDuration: p.duration,
            animationDelay: p.delay,
            opacity: p.opacity,
          }}
        />
      ))}
    </>
  );
}
