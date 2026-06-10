"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import clsx from "clsx";
import type { SongData } from "@/types";
import { aboutYouLetter, fortnightLetter } from "@/data/letters";

interface Props {
  song: SongData;
  onClose: () => void;
}

const FT_PHOTOS = [
  "/7206a7e4-3813-4c03-9192-1a67ee1cb5a6.jpg",
  "/ab783645-f8e7-4ebf-97d5-fbaac36d419a.jpg",
  "/35b56871-7dfb-4589-bbd8-16805bd575bb.jpg",
  "/383b2e93-7b78-4d1a-bc64-429e9e0d5540.jpg",
  "/4b5aa73b-d0fa-4b9b-880c-1211de91f741.jpg",
  "/55b1b896-cd1d-4889-b493-1551ab5440f2.jpg"
];

const AY_PHOTOS = [
  "/345ff637-d508-4b45-86a2-3a89a82fa25f.jpg",
  "/e5f9ad96-3096-4479-bb65-b20ee52367b9.jpg",
  "/5d578b8d-aacf-4780-a2d1-6560bcedeb12.jpg",
  "/5e924c98-4693-4192-9c04-fbdcb243c07c.jpg",
  "/657ddf49-4d0b-452a-96ec-d84f6633455d.jpg",
  "/a6ab4dc6-c2f5-4cff-a148-cb144d348bb6.jpg"
];

function Polaroid({ src, caption, theme }: { src: string; caption: string; theme: string }) {
  const isAy = theme === "ay";
  return (
    <div className={clsx(
      "mx-auto my-8 p-3 pb-5 rounded shadow-2xl max-w-[280px] w-full border transition-all duration-500 hover:scale-[1.02]",
      isAy
        ? "bg-[#161626] border-ay-accent/10 shadow-black/60 rotate-[-1.5deg] hover:rotate-[1deg]"
        : "bg-[#fcfaf5] border-ft-accent/15 shadow-amber-900/10 rotate-[1.5deg] hover:rotate-[-1deg]"
    )}>
      <div className="aspect-[4/3] w-full relative rounded overflow-hidden mb-3 bg-black/10 flex items-center justify-center">
        {/* Blurred backdrop wrapper */}
        <Image src={src} alt="" fill className="object-cover blur-sm scale-110 opacity-30 pointer-events-none" unoptimized />
        {/* Clean fit overlay */}
        <div className="w-full h-full relative z-10">
          <Image src={src} alt={caption} fill className="object-contain" unoptimized />
        </div>
      </div>
      <p className={clsx(
        "font-cormorant italic text-[13px] text-center tracking-wider",
        isAy ? "text-ay-text/80" : "text-ft-text/80"
      )}>
        {caption}
      </p>
    </div>
  );
}

export default function LetterOverlay({ song, onClose }: Props) {
  const isAy = song.theme === "ay";
  // Use the custom letters from letters.ts (where you type your long letters)
  const paragraphs = isAy ? aboutYouLetter : fortnightLetter;
  const photos = isAy ? AY_PHOTOS : FT_PHOTOS;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className={clsx(
        "fixed inset-0 z-[60] flex flex-col items-center justify-start overflow-hidden p-4 md:p-12 select-text",
        isAy
          ? "bg-[#0c0c14] text-[#e8e4ff]"
          : "bg-[#f4efe6] text-[#2c1b0c]"
      )}
    >
      {/* ── ATMOSPHERIC ELEMENTS ── */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div
          className={clsx(
            "absolute w-[300px] h-[300px] rounded-full -top-12 -right-12 blur-[100px] opacity-20 animate-pulse",
            isAy ? "bg-ay-accent" : "bg-ft-accent"
          )}
          style={{ animationDuration: "9s" }}
        />
        <div
          className={clsx(
            "absolute w-[300px] h-[300px] rounded-full -bottom-12 -left-12 blur-[100px] opacity-15 animate-pulse",
            isAy ? "bg-[#4f3fff]" : "bg-[#eed4b6]"
          )}
          style={{ animationDuration: "13s" }}
        />
      </div>

      {/* ── HEADER ── */}
      <div className={clsx(
        "w-full max-w-xl z-10 flex items-center justify-between border-b pb-4 mb-6 flex-shrink-0 select-none",
        isAy ? "border-ay-accent/15" : "border-ft-accent/15"
      )}>
        <button
          onClick={onClose}
          className={clsx(
            "px-4 py-1.5 rounded-full text-[10px] tracking-widest uppercase border transition-all duration-300 hover:scale-105 active:scale-95 bg-black/5 backdrop-blur-sm",
            isAy
              ? "border-ay-accent/30 text-ay-text hover:border-ay-accent"
              : "border-ft-accent/30 text-ft-text hover:border-ft-accent"
          )}
        >
          ← Close Letter
        </button>
        <div className="text-[10px] tracking-widest uppercase opacity-60">
          Letter for my baby
        </div>
      </div>

      {/* ── LETTER CONTENT AREA ── */}
      <div className={clsx(
        "w-full max-w-xl flex-1 overflow-y-auto z-10 pr-2 scroll-smooth select-text selection:bg-pink-500/20 lyric-scroll",
        isAy ? "ay-scroll" : "ft-scroll"
      )}>
        <div className="flex flex-col gap-6 py-4">
          <div className="text-center text-xl select-none mb-2">
            <span className={clsx(isAy ? "text-ay-accent" : "text-ft-accent")}>
              ♥
            </span>
          </div>

          {paragraphs.length > 0 ? (
            paragraphs.map((p, idx) => {
              // Interleave polaroid images at paragraphs 1, 3, and 5
              const showImg1 = idx === 1;
              const showImg2 = idx === 3;
              const showImg3 = idx === Math.min(5, paragraphs.length - 1) && paragraphs.length > 5;

              return (
                <div key={idx} className="flex flex-col">
                  <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 0.9, y: 0 }}
                    transition={{ duration: 0.5, delay: idx * 0.05 }}
                    className="font-cormorant italic text-[clamp(17px,2.2vw,21px)] leading-relaxed tracking-wide text-justify font-light"
                  >
                    {/* Render newlines as <br /> so pressing Enter in letters.ts creates real line breaks */}
                    {p.split('\n').map((line, li) => (
                      <span key={li}>
                        {li > 0 && <br />}
                        {line}
                      </span>
                    ))}
                  </motion.p>

                  {showImg1 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                    >
                      <Polaroid src={photos[0]} caption="You are my favorite view" theme={song.theme} />
                    </motion.div>
                  )}
                  {showImg2 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                    >
                      <Polaroid src={photos[1 % photos.length]} caption="Every moment spent with you" theme={song.theme} />
                    </motion.div>
                  )}
                  {showImg3 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                    >
                      <Polaroid src={photos[2 % photos.length]} caption="Always and forever" theme={song.theme} />
                    </motion.div>
                  )}
                </div>
              );
            })
          ) : (
            <p className="font-cormorant italic text-lg text-center opacity-60">
              No letter contents found. Write your custom letter inside the JSON data file!
            </p>
          )}

          {paragraphs.length <= 3 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col gap-4"
            >
              <Polaroid src={photos[0]} caption="My whole heart" theme={song.theme} />
              <Polaroid src={photos[1 % photos.length]} caption="With you is where I belong" theme={song.theme} />
              <Polaroid src={photos[2 % photos.length]} caption="Forever, my baby" theme={song.theme} />
            </motion.div>
          )}

          {/* Ending Signature */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ duration: 0.8, delay: paragraphs.length * 0.05 }}
            className="text-right mt-12 mb-8 select-none"
          >
            <p className="font-cormorant text-md uppercase tracking-widest opacity-60">
              Always and Forever,
            </p>
            <p className="font-cormorant italic text-2xl font-light mt-2">
              Frankie :3
            </p>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
