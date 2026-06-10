"use client";

import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import clsx from "clsx";
import { PlayIcon, PauseIcon, ChevronLeftIcon, HeartIcon } from "./Icons";

interface EditItem {
  id: string;
  title: string;
  artist: string;
  localSrc: string;
  backupSrc: string;
  thumbnail: string;
  color: string;
  glow: string;
  borderColor: string;
  tag: string;
}

const EDITS: EditItem[] = [
  {
    id: "about-you",
    title: "About You",
    artist: "The 1975",
    localSrc: "/videos/de066753-52dc-4a26-9894-9303b1ee400a.mp4",
    backupSrc: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    thumbnail: "/7206a7e4-3813-4c03-9192-1a67ee1cb5a6.jpg",
    color: "from-purple-900/60 to-indigo-950/60",
    glow: "rgba(123, 111, 255, 0.35)",
    borderColor: "border-purple-500/30",
    tag: "Dreamy & Cinematic"
  },
  {
    id: "fortnight",
    title: "Fortnight",
    artist: "Taylor Swift ft. Post Malone",
    localSrc: "/videos/a93137eb-be0f-42dd-b733-1a467134652b.mp4",
    backupSrc: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    thumbnail: "/345ff637-d508-4b45-86a2-3a89a82fa25f.jpg",
    color: "from-amber-950/60 to-orange-950/60",
    glow: "rgba(184, 92, 56, 0.35)",
    borderColor: "border-amber-600/30",
    tag: "Atmospheric & Vintage"
  },
  {
    id: "kanibalismo",
    title: "Pag-Ibig ay Kanibalismo",
    artist: "Tanya Markova",
    localSrc: "/videos/6d2963cf-2f19-4944-af20-6e28472d3b2d.mp4",
    backupSrc: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    thumbnail: "/e5f9ad96-3096-4479-bb65-b20ee52367b9.jpg",
    color: "from-rose-950/60 to-red-950/60",
    glow: "rgba(239, 68, 68, 0.35)",
    borderColor: "border-red-500/30",
    tag: "Chotic & Intense"
  },
  {
    id: "a-thousand-years",
    title: "A Thousand Years",
    artist: "Christina Perri",
    localSrc: "/videos/ad73d0d8-5380-42f6-94ff-251b7f21e032.mp4",
    backupSrc: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    thumbnail: "/ab783645-f8e7-4ebf-97d5-fbaac36d419a.jpg",
    color: "from-yellow-950/60 to-amber-900/60",
    glow: "rgba(234, 179, 8, 0.35)",
    borderColor: "border-yellow-500/30",
    tag: "Timeless & Romantic"
  }
];

interface Props {
  isActive: boolean;
}

export default function EditsPage({ isActive }: Props) {
  const [activeVideo, setActiveVideo] = useState<EditItem | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="w-[100vw] h-dvh flex-shrink-0 relative overflow-hidden bg-[#0a070e] text-[#f4ebf8] flex flex-col justify-between select-none">
      {/* Background ambience orbs */}
      <div className="absolute w-[400px] h-[400px] rounded-full pointer-events-none z-0 bg-[rgba(123,111,255,0.08)] -top-20 -left-20 blur-[100px] animate-pulse" style={{ animationDuration: "10s" }} />
      <div className="absolute w-[350px] h-[350px] rounded-full pointer-events-none z-0 bg-[rgba(239,68,68,0.06)] bottom-[10%] right-[5%] blur-[100px] animate-pulse" style={{ animationDuration: "12s" }} />

      {/* Inner layout */}
      <div className="absolute inset-0 z-10 flex flex-col p-[clamp(18px,4vw,36px)] justify-between">
        {/* Header */}
        <header className="flex-shrink-0 text-center md:text-left mt-[clamp(8px,1vh,20px)]">
          <span className="text-[10px] tracking-[0.25em] uppercase text-purple-400 font-medium">For my Love Love</span>
          <h1 className="font-cormorant italic font-light text-[clamp(26px,4.5vw,42px)] leading-tight tracking-tight mt-1">
            Frankie & Ly Memories
          </h1>
          <p className="text-[11px] tracking-wide text-white/50 mt-1.5 max-w-md mx-auto md:mx-0">
            The collection of clips and songs that defines the favorite and recorded chapters of our story :)
          </p>
        </header>

        {/* 4 Interactive Big Boxes Grid */}
        <main className="flex-1 flex items-center justify-center my-6 min-h-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 w-full max-w-4xl h-[340px] sm:h-[380px] md:h-[480px]">
            {EDITS.map((item) => {
              return (
                <motion.button
                  key={item.id}
                  onClick={() => setActiveVideo(item)}
                  whileHover={{ scale: 1.025, y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  className={clsx(
                    "w-full h-full relative rounded-2xl overflow-hidden border text-left flex flex-col justify-end p-5 md:p-6 group cursor-pointer transition-all duration-300 shadow-lg",
                    "bg-gradient-to-br", item.color, item.borderColor
                  )}
                  style={{
                    boxShadow: `0 8px 30px -10px rgba(0,0,0,0.5)`
                  }}
                >
                  {/* Glow effect on hover */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0"
                    style={{
                      background: `radial-gradient(circle at 50% 120%, ${item.glow}, transparent 70%)`
                    }}
                  />

                  {/* Background Image / Thumbnail */}
                  <div className="absolute inset-0 z-0 opacity-30 group-hover:opacity-45 transition-opacity duration-500 mix-blend-overlay">
                    <Image
                      src={item.thumbnail}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-108"
                      unoptimized
                    />
                  </div>

                  {/* Hover Visuals (Play Circle Button) */}
                  <div className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-60 group-hover:opacity-100 group-hover:bg-white group-hover:text-black transition-all duration-300">
                    <PlayIcon className="w-4 h-4 ml-0.5" />
                  </div>

                  {/* Details */}
                  <div className="relative z-10">
                    <span className="text-[9px] tracking-widest uppercase font-medium bg-white/10 backdrop-blur-md px-2.5 py-1 rounded-full text-white/80 border border-white/5">
                      {item.tag}
                    </span>
                    <h3 className="font-cormorant italic font-light text-[clamp(20px,2.8vw,26px)] leading-none text-white tracking-wide mt-3 mb-1">
                      {item.title}
                    </h3>
                    <p className="text-[11px] tracking-wide text-white/60">
                      {item.artist}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </main>

        {/* Footer info spacer */}
        <footer className="flex-shrink-0 text-center pb-2">
          <div className="flex items-center justify-center gap-2 text-[10px] tracking-[0.18em] uppercase text-white/30">
            <HeartIcon className="w-3 h-3 text-red-500/50 animate-pulse" />
            <span>Forever & Always • Volume 3</span>
            <HeartIcon className="w-3 h-3 text-red-500/50 animate-pulse" />
          </div>
        </footer>
      </div>

      {/* High-quality Enhanced Video Player Overlay */}
      {mounted && typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          {activeVideo && (
            <VideoOverlay
              item={activeVideo}
              onClose={() => setActiveVideo(null)}
            />
          )}
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
}

const RUBBISH_PHOTOS = [
  "/345ff637-d508-4b45-86a2-3a89a82fa25f.jpg",
  "/e5f9ad96-3096-4479-bb65-b20ee52367b9.jpg",
  "/5d578b8d-aacf-4780-a2d1-6560bcedeb12.jpg",
  "/5e924c98-4693-4192-9c04-fbdcb243c07c.jpg",
  "/657ddf49-4d0b-452a-96ec-d84f6633455d.jpg",
  "/a6ab4dc6-c2f5-4cff-a148-cb144d348bb6.jpg",
  "/7206a7e4-3813-4c03-9192-1a67ee1cb5a6.jpg",
  "/ab783645-f8e7-4ebf-97d5-fbaac36d419a.jpg",
  "/35b56871-7dfb-4589-bbd8-16805bd575bb.jpg",
  "/383b2e93-7b78-4d1a-bc64-429e9e0d5540.jpg",
  "/55b1b896-cd1d-4889-b493-1551ab5440f2.jpg",
  "/55cc9dea-af14-441b-b6ea-0be1664eca48.jpg"
];

// ── CUSTOM HIGH QUALITY MOBILE-SUPPORTED VIDEO OVERLAY ──
function VideoOverlay({ item, onClose }: { item: EditItem; onClose: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [videoError, setVideoError] = useState(false);

  const [ambientPhotos, setAmbientPhotos] = useState<string[]>([]);
  const [overlayHearts, setOverlayHearts] = useState<Array<{ id: number; x: number; scale: number; duration: number; delay: number }>>([]);

  // Generate unique random ambient photos periodically when playing and not fullscreened
  useEffect(() => {
    if (!playing || isFullscreen) {
      setAmbientPhotos([]);
      return;
    }

    const updatePhotos = () => {
      const shuffled = [...RUBBISH_PHOTOS].sort(() => 0.5 - Math.random());
      // Show 10 unique photos (5 top, 5 bottom)
      setAmbientPhotos(shuffled.slice(0, 10));
    };

    updatePhotos();
    const interval = setInterval(updatePhotos, 6000);
    return () => clearInterval(interval);
  }, [playing, isFullscreen]);

  // Generate floating heart particles in overlay background
  useEffect(() => {
    if (!playing || isFullscreen) {
      setOverlayHearts([]);
      return;
    }
    const list = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      scale: 0.4 + Math.random() * 0.7,
      duration: 6 + Math.random() * 6,
      delay: Math.random() * -10,
    }));
    setOverlayHearts(list);
  }, [playing, isFullscreen]);

  // Play / Pause toggle
  const togglePlay = () => {
    if (!videoRef.current) return;
    if (playing) {
      videoRef.current.pause();
    } else {
      videoRef.current.play().catch((err) => {
        console.log("Playback failed, attempting mute play:", err);
        if (videoRef.current) {
          videoRef.current.muted = true;
          setMuted(true);
          videoRef.current.play();
        }
      });
    }
  };

  // Skip seconds back/forward
  const skip = (seconds: number) => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = Math.max(0, Math.min(videoRef.current.duration || 0, videoRef.current.currentTime + seconds));
  };

  // Volume slider handler
  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (videoRef.current) {
      videoRef.current.volume = val;
      videoRef.current.muted = val === 0;
      setMuted(val === 0);
    }
  };

  // Fullscreen handler
  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().then(() => setIsFullscreen(true)).catch((err) => console.log(err));
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch((err) => console.log(err));
    }
  };

  // Sync fullscreen state changes
  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === " ") {
        e.preventDefault();
        togglePlay();
      }
      if (e.key === "ArrowLeft") skip(-5);
      if (e.key === "ArrowRight") skip(5);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [playing, onClose]);

  // Sync video time updates
  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const cur = videoRef.current.currentTime;
    const dur = videoRef.current.duration || 0;
    setCurrentTime(cur);
    setProgress(dur > 0 ? (cur / dur) * 100 : 0);
  };

  const handleLoadedMetadata = () => {
    if (!videoRef.current) return;
    setDuration(videoRef.current.duration);
    setIsLoading(false);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    if (!videoRef.current || duration === 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const offsetX = clientX - rect.left;
    const percentage = Math.max(0, Math.min(1, offsetX / rect.width));
    videoRef.current.currentTime = percentage * duration;
    setProgress(percentage * 100);
  };

  // Format time (e.g. 02:40)
  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const handleVideoError = () => {
    setVideoError(true);
    setIsLoading(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="fixed inset-0 z-[100] bg-black/95 flex flex-col items-center justify-center p-4 md:p-8 backdrop-blur-md animate-none"
    >
      {/* Dismiss overlay click background */}
      <div className="absolute inset-0 z-0" onClick={onClose} />

      {/* ── BACKGROUND AMBIENT PICTURE POP-UPS & FLOATING HEARTS (Hidden in Fullscreen) ── */}
      {!isFullscreen && playing && (
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          {/* Floating Hearts in background */}
          <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
            {overlayHearts.map((h) => (
              <motion.div
                key={`overlay-heart-${h.id}`}
                initial={{ y: "110vh", opacity: 0 }}
                animate={{ y: "-10vh", opacity: [0, 0.45, 0.45, 0] }}
                transition={{ duration: h.duration, repeat: Infinity, delay: h.delay, ease: "linear" }}
                style={{ left: `${h.x}%`, scale: h.scale }}
                className={clsx(
                  "absolute bottom-0 text-[18px]",
                  item.id === "about-you" && "text-purple-400/20",
                  item.id === "fortnight" && "text-amber-500/20",
                  item.id === "kanibalismo" && "text-red-500/20",
                  item.id === "a-thousand-years" && "text-yellow-400/20"
                )}
              >
                ♥
              </motion.div>
            ))}
          </div>

          {/* Top Row Photos (5 distributed horizontally) */}
          {ambientPhotos.length >= 10 && (
            <div className="absolute top-4 inset-x-0 flex justify-around items-center h-20 sm:h-24 md:h-36 px-4 pointer-events-none z-10">
              {ambientPhotos.slice(0, 5).map((photo, index) => {
                const rot = (index % 2 === 0 ? -5 : 5) + (index === 2 ? -2 : 0);
                return (
                  <motion.div
                    key={`top-photo-${photo}`}
                    initial={{ opacity: 0, scale: 0.8, y: -10, rotate: rot }}
                    animate={{ opacity: 0.75, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.5 }}
                    className="w-14 h-14 sm:w-20 sm:h-20 md:w-32 md:h-32 bg-white/5 border border-white/10 p-0.5 md:p-1.5 rounded shadow-2xl backdrop-blur-sm overflow-hidden flex items-center justify-center flex-shrink-0"
                  >
                    <div className="relative w-full h-full">
                      <Image src={photo} alt="ambient memory" fill className="object-contain" unoptimized />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* Bottom Row Photos (5 distributed horizontally) */}
          {ambientPhotos.length >= 10 && (
            <div className="absolute bottom-4 inset-x-0 flex justify-around items-center h-20 sm:h-24 md:h-36 px-4 pointer-events-none z-10">
              {ambientPhotos.slice(5, 10).map((photo, index) => {
                const rot = (index % 2 === 0 ? 5 : -5) + (index === 2 ? 2 : 0);
                return (
                  <motion.div
                    key={`bottom-photo-${photo}`}
                    initial={{ opacity: 0, scale: 0.8, y: 10, rotate: rot }}
                    animate={{ opacity: 0.75, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.5 }}
                    className="w-14 h-14 sm:w-20 sm:h-20 md:w-32 md:h-32 bg-white/5 border border-white/10 p-0.5 md:p-1.5 rounded shadow-2xl backdrop-blur-sm overflow-hidden flex items-center justify-center flex-shrink-0"
                  >
                    <div className="relative w-full h-full">
                      <Image src={photo} alt="ambient memory" fill className="object-contain" unoptimized />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Video Container */}
      <motion.div
        ref={containerRef}
        initial={{ scale: 0.95, y: 15 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 15 }}
        transition={{ type: "spring", damping: 25, stiffness: 220 }}
        className="w-full max-w-3xl aspect-video md:aspect-[16/9] rounded-2xl border border-white/10 bg-black/80 shadow-2xl relative overflow-hidden z-20 flex flex-col group/player justify-between"
      >
        {/* TOP PANEL: Title & Dismiss Button */}
        <div className="absolute top-0 inset-x-0 bg-gradient-to-b from-black/80 to-transparent p-4 flex items-center justify-between z-30 transition-all duration-300">
          <div>
            <h2 className="font-cormorant italic text-lg text-white font-light tracking-wide">{item.title}</h2>
            <p className="text-[10px] text-white/50 tracking-wider uppercase leading-none mt-0.5">{item.artist}</p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 active:scale-90 border border-white/10 text-white flex items-center justify-center transition-all"
            aria-label="Close player"
          >
            ✕
          </button>
        </div>

        {/* LOADING & ERROR INDICATORS */}
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/75 z-20">
            <div className="flex flex-col items-center gap-3">
              <div className="w-10 h-10 rounded-full border-t-2 border-r-2 border-purple-500 animate-spin" />
              <span className="text-xs tracking-widest uppercase text-white/50">Loading Edit...</span>
            </div>
          </div>
        )}

        {videoError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-950 p-6 text-center z-20 border border-white/5">
            <span className="text-3xl mb-2">📹</span>
            <h3 className="font-cormorant italic text-xl text-white font-medium">Add Your Edit File!</h3>
            <p className="text-xs text-white/60 max-w-sm mt-2 leading-relaxed">
              Place your video file in <code className="bg-white/10 px-1 py-0.5 rounded text-purple-300">public/videos/</code> and name it <code className="bg-white/10 px-1 py-0.5 rounded text-purple-300">{item.id}.mp4</code>.
            </p>
            <button
              onClick={() => {
                setVideoError(false);
                setIsLoading(true);
                if (videoRef.current) {
                  videoRef.current.src = item.backupSrc;
                  videoRef.current.load();
                }
              }}
              className="mt-5 px-5 py-2 rounded-full bg-purple-600/80 hover:bg-purple-600 border border-purple-400/20 text-white text-xs tracking-wider uppercase transition-all duration-300"
            >
              Play Online Sample Instead
            </button>
          </div>
        )}

        {/* ACTUAL HTML5 VIDEO PLAYER ELEMENT */}
        {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
        <video
          ref={videoRef}
          src={item.localSrc}
          className="w-full h-full object-contain z-0 cursor-pointer"
          playsInline
          autoPlay
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onError={handleVideoError}
          onClick={togglePlay}
        />

        {/* PLAYBACK INTERLAY OVERLAY - CENTER SCREEN */}
        <div
          onClick={togglePlay}
          className="absolute inset-0 z-10 flex items-center justify-center pointer-events-auto cursor-pointer"
        >
          <AnimatePresence>
            {!playing && !isLoading && !videoError && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="w-16 h-16 rounded-full bg-black/60 border border-white/20 flex items-center justify-center text-white shadow-2xl transition-transform hover:scale-105"
              >
                <PlayIcon className="w-6 h-6 ml-1" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* BOTTOM PANEL: CUSTOM ADVANCED CONTROLS */}
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-4 pt-10 z-20 opacity-100 md:opacity-0 md:group-hover/player:opacity-100 transition-opacity duration-300 pointer-events-auto flex flex-col gap-2">
          {/* Seek Bar */}
          <div
            onClick={handleSeek}
            onTouchStart={handleSeek}
            className="w-full h-1.5 bg-white/20 rounded-full cursor-pointer relative group/bar flex items-center mb-1"
          >
            <div
              className="absolute top-0 bottom-0 left-0 bg-purple-500 rounded-full"
              style={{ width: `${progress}%` }}
            />
            {/* Grab dot */}
            <div
              className="absolute w-3 h-3 rounded-full bg-white border border-purple-500 shadow-md transform -translate-x-1/2 opacity-100 scale-100 group-hover/bar:scale-125 transition-transform"
              style={{ left: `${progress}%` }}
            />
          </div>

          {/* Controls Bar */}
          <div className="flex items-center justify-between text-white mt-1">
            <div className="flex items-center gap-4 flex-1">
              <button
                onClick={togglePlay}
                className="text-white hover:text-purple-400 active:scale-90 transition-colors"
                aria-label={playing ? "Pause" : "Play"}
              >
                {playing ? <PauseIcon className="w-5 h-5" /> : <PlayIcon className="w-5 h-5" />}
              </button>

              <div className="flex items-center gap-2 group/volume">
                <button
                  onClick={() => {
                    if (!videoRef.current) return;
                    const newMuted = !muted;
                    videoRef.current.muted = newMuted;
                    setMuted(newMuted);
                    if (newMuted) {
                      videoRef.current.volume = 0;
                    } else {
                      videoRef.current.volume = volume;
                    }
                  }}
                  className="text-white hover:text-purple-400 text-xs transition-colors"
                  aria-label="Toggle Mute"
                >
                  {muted ? "🔇" : "🔊"}
                </button>
                {/* Volume measurement slider */}
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={muted ? 0 : volume}
                  onChange={handleVolumeChange}
                  className="w-16 md:w-20 h-1 accent-purple-500 bg-white/20 rounded-lg appearance-none cursor-pointer"
                  aria-label="Volume slider"
                />
                <span className="text-[10px] font-mono text-white/50 w-6">
                  {Math.round((muted ? 0 : volume) * 100)}%
                </span>
              </div>

              {/* Time display */}
              <span className="text-[11px] text-white/70 font-mono hidden xs:inline">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>
            </div>

            <div className="flex items-center gap-4">
              {/* Skip back 5s */}
              <button
                onClick={() => skip(-5)}
                className="text-[11px] font-bold tracking-widest hover:text-purple-400 transition-colors flex items-center"
                title="Rewind 5s"
              >
                -5s
              </button>
              {/* Skip forward 5s */}
              <button
                onClick={() => skip(5)}
                className="text-[11px] font-bold tracking-widest hover:text-purple-400 transition-colors flex items-center"
                title="Forward 5s"
              >
                +5s
              </button>

              {/* Fullscreen button */}
              <button
                onClick={toggleFullscreen}
                className="text-white hover:text-purple-400 text-xs tracking-widest uppercase transition-colors"
                title="Toggle Fullscreen"
              >
                {isFullscreen ? "🗖 Window" : "🗖 Fullscreen"}
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
