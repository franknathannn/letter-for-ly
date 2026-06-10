"use client";

import { useEffect, useState, useMemo, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import clsx from "clsx";
import type { SongData } from "@/types";
import type { AudioState } from "@/hooks/useAudio";
import { PlayIcon, PauseIcon, ChevronLeftIcon, ChevronRightIcon, ArrowLeftIcon, HeartIcon } from "./Icons";

interface Props {
  song: SongData;
  isActive: boolean;
  audioState: AudioState;
  onToggleMusic: () => void;
  onClose: () => void;
}

const FT_PHOTOS = [
  "/7206a7e4-3813-4c03-9192-1a67ee1cb5a6.jpg",
  "/ab783645-f8e7-4ebf-97d5-fbaac36d419a.jpg",
  "/35b56871-7dfb-4589-bbd8-16805bd575bb.jpg",
  "/383b2e93-7b78-4d1a-bc64-429e9e0d5540.jpg",
  "/4b5aa73b-d0fa-4b9b-880c-1211de91f741.jpg",
  "/55b1b896-cd1d-4889-b493-1551ab5440f2.jpg",
  "/55cc9dea-af14-441b-b6ea-0be1664eca48.jpg"
];

const AY_PHOTOS = [
  "/345ff637-d508-4b45-86a2-3a89a82fa25f.jpg",
  "/e5f9ad96-3096-4479-bb65-b20ee52367b9.jpg",
  "/5d578b8d-aacf-4780-a2d1-6560bcedeb12.jpg",
  "/5e924c98-4693-4192-9c04-fbdcb243c07c.jpg",
  "/657ddf49-4d0b-452a-96ec-d84f6633455d.jpg",
  "/a6ab4dc6-c2f5-4cff-a148-cb144d348bb6.jpg"
];

const ROMANTIC_CAPTIONS = [
  "Our happy place",
  "Holding you close",
  "Beautiful moments",
  "My absolute favorite",
  "Always & forever",
  "My baby",
  "You are my home",
  "Sweet memories",
  "With you, I'm complete"
];

interface FloatingMoment {
  id: number;
  src: string;
  caption: string;
  top: number;
  left: number;
  rotate: number;
}

interface HeartBurst {
  id: number;
  x: number;
  y: number;
}

type SlideDir = 1 | -1;

const slideVariants = {
  enter: (dir: SlideDir) => ({
    x: dir > 0 ? 280 : -280,
    opacity: 0,
    scale: 0.92,
    rotateY: dir > 0 ? 12 : -12,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    rotateY: 0,
  },
  exit: (dir: SlideDir) => ({
    x: dir > 0 ? -280 : 280,
    opacity: 0,
    scale: 0.92,
    rotateY: dir > 0 ? -12 : 12,
  }),
};

export default function RomanticReplay({ song, isActive, audioState, onToggleMusic, onClose }: Props) {
  const isAy = song.theme === "ay";
  const { currentTime, playing } = audioState;

  const SLIDESHOW_PHOTOS = isAy ? AY_PHOTOS : FT_PHOTOS;

  // Slideshow state
  const [photoIdx, setPhotoIdx] = useState(0);
  const [slideDir, setSlideDir] = useState<SlideDir>(1);

  // Letter paragraphs — synced to photo slideshow (changes when photo changes)
  const letterParagraphs = song.letterParagraphs || (song.letters || []).map((l) => l.text);

  // Heart burst on photo tap
  const [heartBursts, setHeartBursts] = useState<HeartBurst[]>([]);
  let burstIdRef = 0;

  const handlePhotoTap = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0]?.clientX || rect.width / 2 : (e as React.MouseEvent).clientX;
    const clientY = 'touches' in e ? e.touches[0]?.clientY || rect.height / 2 : (e as React.MouseEvent).clientY;
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const newBurst: HeartBurst = { id: Date.now() + Math.random(), x, y };
    setHeartBursts((prev) => [...prev.slice(-5), newBurst]);

    // Auto-remove after animation
    setTimeout(() => {
      setHeartBursts((prev) => prev.filter((b) => b.id !== newBurst.id));
    }, 1500);
  }, []);

  const goNext = useCallback(() => {
    setSlideDir(1);
    setPhotoIdx((prev) => (prev + 1) % SLIDESHOW_PHOTOS.length);
  }, [SLIDESHOW_PHOTOS]);

  const goPrev = useCallback(() => {
    setSlideDir(-1);
    setPhotoIdx((prev) => (prev - 1 + SLIDESHOW_PHOTOS.length) % SLIDESHOW_PHOTOS.length);
  }, [SLIDESHOW_PHOTOS]);

  // Active lyric line
  const activeLyric = useMemo(() => {
    let activeText = "";
    for (const line of song.lines) {
      if (line.t !== null && line.t <= currentTime) {
        activeText = line.text;
      }
    }
    return activeText;
  }, [song.lines, currentTime]);

  // Current letter paragraph — synced to photo index
  const currentLetter = letterParagraphs.length > 0
    ? letterParagraphs[photoIdx % letterParagraphs.length]
    : "";

  // Floating polaroid moments
  const [moments, setMoments] = useState<FloatingMoment[]>([]);

  useEffect(() => {
    if (!playing) return;
    let idCounter = 0;
    const interval = setInterval(() => {
      const randomSrc = SLIDESHOW_PHOTOS[Math.floor(Math.random() * SLIDESHOW_PHOTOS.length)];
      const randomCap = ROMANTIC_CAPTIONS[Math.floor(Math.random() * ROMANTIC_CAPTIONS.length)];
      const inLeftZone = Math.random() > 0.5;
      const left = inLeftZone ? 3 + Math.random() * 10 : 77 + Math.random() * 10;
      const top = 18 + Math.random() * 45;
      const rotate = -12 + Math.random() * 24;
      const newMoment: FloatingMoment = { id: idCounter++, src: randomSrc, caption: randomCap, top, left, rotate };
      setMoments((prev) => {
        const next = [...prev, newMoment];
        if (next.length > 2) next.shift();
        return next;
      });
    }, 6000);
    return () => clearInterval(interval);
  }, [playing, SLIDESHOW_PHOTOS]);

  // Floating heart particles
  const [particles, setParticles] = useState<Array<{ id: number; x: number; scale: number; duration: number; delay: number }>>([]);

  useEffect(() => {
    const list = Array.from({ length: 18 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      scale: 0.4 + Math.random() * 0.7,
      duration: 6 + Math.random() * 8,
      delay: Math.random() * -14,
    }));
    setParticles(list);
  }, []);

  // Sparkle particles (extra romantic touch)
  const [sparkles, setSparkles] = useState<Array<{ id: number; x: number; y: number; size: number; duration: number; delay: number }>>([]);

  useEffect(() => {
    const list = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 2 + Math.random() * 4,
      duration: 2 + Math.random() * 3,
      delay: Math.random() * -5,
    }));
    setSparkles(list);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className={clsx(
        "fixed inset-0 z-50 flex flex-col select-none",
        isAy ? "bg-ay-bg text-ay-text" : "bg-[#110c08] text-[#f7efe2]"
      )}
    >
      {/* ── BACKGROUND BLURRED SLIDESHOW ── */}
      <div className="absolute inset-0 z-0 overflow-hidden opacity-30 blur-2xl scale-105 pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={photoIdx}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0"
          >
            <Image src={SLIDESHOW_PHOTOS[photoIdx]} alt="bg" fill className="object-cover" unoptimized />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── FLOATING HEART PARTICLES ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ y: "110vh", opacity: 0 }}
            animate={{ y: "-10vh", opacity: [0, 0.6, 0.6, 0] }}
            transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "linear" }}
            style={{ left: `${p.x}%`, scale: p.scale }}
            className="absolute bottom-0"
          >
            <HeartIcon className={clsx("drop-shadow-[0_0_6px_rgba(255,105,180,0.3)]", isAy ? "text-purple-400/40 w-4 h-4" : "text-rose-400/40 w-4 h-4")} />
          </motion.div>
        ))}
      </div>

      {/* ── TWINKLING SPARKLES ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
        {sparkles.map((s) => (
          <motion.div
            key={`sp-${s.id}`}
            animate={{ opacity: [0, 1, 0], scale: [0.5, 1.2, 0.5] }}
            transition={{ duration: s.duration, repeat: Infinity, delay: s.delay, ease: "easeInOut" }}
            style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.size, height: s.size }}
            className={clsx("absolute rounded-full", isAy ? "bg-purple-300/50" : "bg-amber-200/50")}
          />
        ))}
      </div>

      {/* ── FLOATING POLAROID MOMENTS (DESKTOP) ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-20 hidden lg:block">
        <AnimatePresence>
          {moments.map((m) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, scale: 0.5, y: 30 }}
              animate={{ opacity: 1, scale: 0.95, y: 0 }}
              exit={{ opacity: 0, scale: 0.7, y: -30 }}
              transition={{ type: "spring", stiffness: 100, damping: 15 }}
              style={{ top: `${m.top}%`, left: `${m.left}%`, rotate: `${m.rotate}deg` }}
              className={clsx(
                "absolute p-2.5 pb-4 w-40 rounded shadow-2xl border bg-opacity-95 backdrop-blur-sm",
                isAy ? "bg-[#181829] border-ay-accent/25" : "bg-[#fdfbf7] border-ft-accent/25"
              )}
            >
              <div className="aspect-[4/3] w-full relative rounded overflow-hidden mb-2 bg-black/10">
                <Image src={m.src} alt="Memory" fill className="object-contain" unoptimized />
              </div>
              <p className={clsx(
                "font-cormorant italic text-[11px] text-center tracking-wider leading-none",
                isAy ? "text-ay-text/75" : "text-ft-text/75"
              )}>
                {m.caption}
              </p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* ── ATMOSPHERE LIGHT ORBS ── */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div
          className={clsx("absolute w-[450px] h-[450px] rounded-full -top-10 -left-10 blur-[120px] opacity-25 animate-pulse", isAy ? "bg-[#7b6fff]" : "bg-[#b85c38]")}
          style={{ animationDuration: "8s" }}
        />
        <div
          className={clsx("absolute w-[450px] h-[450px] rounded-full -bottom-10 -right-10 blur-[120px] opacity-20 animate-pulse", isAy ? "bg-[#4f3fff]" : "bg-[#e89b78]")}
          style={{ animationDuration: "11s" }}
        />
      </div>

      {/* ═══════════ SCROLLABLE CONTENT ═══════════ */}
      <div className={clsx(
        "relative z-30 flex flex-col flex-1 overflow-y-auto lyric-scroll",
        isAy ? "ay-scroll" : "ft-scroll"
      )}>
        {/* ── HEADER ── */}
        <header className="w-full flex flex-col items-center pt-4 px-4 flex-shrink-0">
          <div className="w-full max-w-2xl flex items-center justify-between mb-3">
            <button
              onClick={onClose}
              className={clsx(
                "flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[10px] tracking-widest uppercase border transition-all duration-300 hover:scale-105 active:scale-95 bg-black/40 backdrop-blur-md",
                isAy
                  ? "border-[rgba(123,111,255,0.3)] text-ay-text hover:border-ay-accent"
                  : "border-[rgba(184,92,56,0.3)] text-[#f7efe2] hover:border-ft-accent"
              )}
            >
              <ArrowLeftIcon className="w-3 h-3" />
              <span>Back</span>
            </button>
            <div className="text-[10px] tracking-widest uppercase opacity-60">
              {song.title} • {song.artist}
            </div>
          </div>

          {/* Floating Glassy Active Lyric */}
          <div className="w-full max-w-2xl min-h-[56px] flex items-center justify-center bg-black/45 backdrop-blur-lg rounded-2xl border border-white/5 shadow-2xl px-6 py-2.5 text-center">
            <AnimatePresence mode="wait">
              <motion.p
                key={activeLyric || "intro"}
                initial={{ y: 8, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -8, opacity: 0 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className={clsx(
                  "font-cormorant font-light text-[clamp(16px,2.2vw,22px)] leading-relaxed tracking-wide",
                  isAy
                    ? "text-ay-text [text-shadow:0_0_15px_rgba(123,111,255,0.4)]"
                    : "text-[#f7efe2] [text-shadow:0_0_15px_rgba(184,92,56,0.4)]"
                )}
              >
                {activeLyric || "♪ Instrumental Intro ♪"}
              </motion.p>
            </AnimatePresence>
          </div>
        </header>

        {/* ── CENTER: PHOTO GALLERY ── */}
        <main className="flex-shrink-0 flex flex-col items-center justify-center w-full max-w-sm mx-auto my-4 md:my-6 px-4">
          {/* Photo with prev/next */}
          <div className="relative w-full flex items-center justify-center gap-2 md:gap-4">
            {/* PREV */}
            <button
              onClick={goPrev}
              aria-label="Previous photo"
              className={clsx(
                "w-10 h-10 md:w-11 md:h-11 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-90 backdrop-blur-md border flex-shrink-0 shadow-lg",
                isAy
                  ? "bg-[rgba(123,111,255,0.15)] border-[rgba(123,111,255,0.3)] text-[#c4b8ff] hover:bg-[rgba(123,111,255,0.3)]"
                  : "bg-[rgba(184,92,56,0.15)] border-[rgba(184,92,56,0.3)] text-[#eac8b0] hover:bg-[rgba(184,92,56,0.3)]"
              )}
            >
              <ChevronLeftIcon className="w-5 h-5" />
            </button>

            {/* Photo container */}
            <div
              onClick={handlePhotoTap}
              className={clsx(
                "w-full max-w-[250px] xs:max-w-[280px] md:max-w-[340px] aspect-square rounded-2xl overflow-hidden relative shadow-2xl border bg-black/20 cursor-pointer group",
                isAy ? "border-ay-accent/20" : "border-ft-accent/20"
              )}
              style={{ perspective: "600px" }}
            >
              <AnimatePresence mode="wait" custom={slideDir}>
                <motion.div
                  key={photoIdx}
                  custom={slideDir}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                  className="absolute inset-0 flex items-center justify-center bg-black/10"
                >
                  {/* Blurred Backdrop */}
                  <Image
                    src={SLIDESHOW_PHOTOS[photoIdx]}
                    alt=""
                    fill
                    className="object-cover blur-md scale-110 opacity-40 pointer-events-none"
                    unoptimized
                  />
                  {/* Fitted Image */}
                  <div className="w-full h-full relative z-10">
                    <Image
                      src={SLIDESHOW_PHOTOS[photoIdx]}
                      alt={`Our photo ${photoIdx + 1}`}
                      fill
                      className="object-contain transition-transform duration-700 group-hover:scale-102"
                      priority
                      unoptimized
                    />
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20 pointer-events-none z-10" />

              {/* Photo counter */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 bg-black/50 backdrop-blur-md rounded-full px-3 py-1 text-[10px] tracking-widest text-white/80">
                {photoIdx + 1} / {SLIDESHOW_PHOTOS.length}
              </div>

              {/* Photo Quote/Caption overlay */}
              <div className="absolute top-3 left-3 right-3 z-20 bg-black/60 backdrop-blur-md rounded-xl p-2.5 text-center text-white border border-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <p className="font-cormorant italic text-[11px] leading-snug tracking-wider">
                  {song.photoCaptions && song.photoCaptions[photoIdx] 
                    ? song.photoCaptions[photoIdx] 
                    : ROMANTIC_CAPTIONS[photoIdx % ROMANTIC_CAPTIONS.length]}
                </p>
              </div>

              {/* ── HEART BURSTS ON TAP ── */}
              <AnimatePresence>
                {heartBursts.map((burst) => (
                  <motion.div
                    key={burst.id}
                    initial={{ scale: 0, opacity: 1 }}
                    animate={{ scale: 1, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="absolute z-30 pointer-events-none"
                    style={{ left: burst.x - 20, top: burst.y - 20 }}
                  >
                    {/* Central heart */}
                    <motion.div
                      animate={{ scale: [0.3, 1.8, 1.4], opacity: [1, 1, 0] }}
                      transition={{ duration: 0.9, ease: "easeOut" }}
                    >
                      <HeartIcon className={clsx("w-10 h-10 drop-shadow-[0_0_12px_rgba(255,105,180,0.6)]", isAy ? "text-purple-400" : "text-rose-400")} />
                    </motion.div>
                    {/* Mini hearts radiating outward */}
                    {[0, 60, 120, 180, 240, 300].map((angle) => (
                      <motion.div
                        key={angle}
                        initial={{ x: 0, y: 0, opacity: 1, scale: 0.5 }}
                        animate={{
                          x: Math.cos((angle * Math.PI) / 180) * 40,
                          y: Math.sin((angle * Math.PI) / 180) * 40,
                          opacity: 0,
                          scale: 0.2,
                        }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
                        className="absolute top-2 left-2"
                      >
                        <HeartIcon className={clsx("w-3 h-3", isAy ? "text-purple-300/80" : "text-pink-300/80")} />
                      </motion.div>
                    ))}
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Tap hint */}
              <div className="absolute top-3 right-3 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <HeartIcon className={clsx("w-4 h-4 animate-pulse", isAy ? "text-purple-300/60" : "text-rose-300/60")} />
              </div>
            </div>

            {/* NEXT */}
            <button
              onClick={goNext}
              aria-label="Next photo"
              className={clsx(
                "w-10 h-10 md:w-11 md:h-11 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-90 backdrop-blur-md border flex-shrink-0 shadow-lg",
                isAy
                  ? "bg-[rgba(123,111,255,0.15)] border-[rgba(123,111,255,0.3)] text-[#c4b8ff] hover:bg-[rgba(123,111,255,0.3)]"
                  : "bg-[rgba(184,92,56,0.15)] border-[rgba(184,92,56,0.3)] text-[#eac8b0] hover:bg-[rgba(184,92,56,0.3)]"
              )}
            >
              <ChevronRightIcon className="w-5 h-5" />
            </button>
          </div>

          {/* Photo dots + autoplay toggle */}
          <div className="flex items-center justify-center gap-3 mt-3">
            <div className="flex items-center gap-2">
              {SLIDESHOW_PHOTOS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setSlideDir(i > photoIdx ? 1 : -1);
                    setPhotoIdx(i);
                  }}
                  aria-label={`Go to photo ${i + 1}`}
                  className={clsx(
                    "rounded-full transition-all duration-300 border-none cursor-pointer",
                    i === photoIdx
                      ? clsx("w-3 h-3", isAy ? "bg-ay-accent shadow-[0_0_8px_rgba(123,111,255,0.6)]" : "bg-ft-accent shadow-[0_0_8px_rgba(184,92,56,0.6)]")
                      : "w-2 h-2 bg-white/25 hover:bg-white/45"
                  )}
                />
              ))}
            </div>
            <div className="w-px h-4 bg-white/15" />
            <button
              onClick={onToggleMusic}
              aria-label={playing ? "Pause music" : "Play music"}
              className={clsx(
                "w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-90 border backdrop-blur-md",
                playing
                  ? isAy ? "bg-ay-accent/30 border-ay-accent/40 text-[#c4b8ff]" : "bg-ft-accent/30 border-ft-accent/40 text-[#eac8b0]"
                  : "bg-white/10 border-white/15 text-white/50"
              )}
            >
              {playing ? <PauseIcon className="w-3 h-3" /> : <PlayIcon className="w-3 h-3" />}
            </button>
          </div>
        </main>

        {/* ── LOVE LETTER SECTION (synced to photo slideshow) ── */}
        {letterParagraphs.length > 0 && (
          <div className="w-full max-w-2xl mx-auto flex-1 flex items-center justify-center px-4 py-4 text-center">
            <AnimatePresence mode="wait" custom={slideDir}>
              <motion.p
                key={currentLetter}
                custom={slideDir}
                variants={{
                  enter: (dir: number) => ({ y: dir > 0 ? 20 : -20, opacity: 0, scale: 0.97 }),
                  center: { y: 0, opacity: 0.95, scale: 1 },
                  exit: (dir: number) => ({ y: dir > 0 ? -20 : 20, opacity: 0, scale: 1.02 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.6, ease: "easeOut" }}
                className={clsx(
                  "font-cormorant italic font-light text-[clamp(15px,2vw,19px)] leading-relaxed tracking-wide max-w-xl text-center select-text selection:bg-pink-500/30",
                  isAy ? "text-[#e8e4ff]" : "text-[#eae3d9]"
                )}
              >
                {currentLetter}
              </motion.p>
            </AnimatePresence>
          </div>
        )}

        {/* ── FOOTER — PINNED TO BOTTOM ── */}
        <footer className="w-full flex-shrink-0 px-4 pb-4 pt-2">
          <div className="w-full max-w-2xl mx-auto">
            {/* Progress bar */}
            <div className="w-full h-[3px] bg-white/10 rounded-full overflow-hidden mb-3">
              <motion.div
                className={clsx("h-full rounded-full", isAy ? "bg-ay-accent" : "bg-ft-accent")}
                animate={{ width: `${audioState.duration > 0 ? (currentTime / audioState.duration) * 100 : 0}%` }}
                transition={{ duration: 0.3, ease: "linear" }}
              />
            </div>
            <div className="flex items-center justify-center gap-3">
              <HeartIcon className={clsx("w-3 h-3 animate-pulse", isAy ? "text-purple-400/40" : "text-rose-400/40")} />
              <p className="text-[9px] tracking-widest uppercase opacity-40">
                Dedicated to My Baby • Love Replay Mode
              </p>
              <HeartIcon className={clsx("w-3 h-3 animate-pulse", isAy ? "text-purple-400/40" : "text-rose-400/40")} />
            </div>
          </div>
        </footer>
      </div>
    </motion.div>
  );
}
