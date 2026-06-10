"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface Props {
  onLoginSuccess: () => void;
}

const PUBLIC_PHOTOS = [
  "/7206a7e4-3813-4c03-9192-1a67ee1cb5a6.jpg",
  "/ab783645-f8e7-4ebf-97d5-fbaac36d419a.jpg",
  "/35b56871-7dfb-4589-bbd8-16805bd575bb.jpg",
  "/383b2e93-7b78-4d1a-bc64-429e9e0d5540.jpg",
  "/55b1b896-cd1d-4889-b493-1551ab5440f2.jpg",
  "/55cc9dea-af14-441b-b6ea-0be1664eca48.jpg",
  "/345ff637-d508-4b45-86a2-3a89a82fa25f.jpg",
  "/e5f9ad96-3096-4479-bb65-b20ee52367b9.jpg",
  "/5d578b8d-aacf-4780-a2d1-6560bcedeb12.jpg",
  "/5e924c98-4693-4192-9c04-fbdcb243c07c.jpg",
  "/657ddf49-4d0b-452a-96ec-d84f6633455d.jpg",
  "/a6ab4dc6-c2f5-4cff-a148-cb144d348bb6.jpg",
];

interface FloatingItem {
  id: string;
  type: "heart" | "photo";
  src?: string;
  pathX: string[];
  pathY: string[];
  pathRotate: number[];
  scale: number;
  duration: number;
  delay: number;
}

export default function Dashboard({ onLoginSuccess }: Props) {
  const [inputs, setInputs] = useState<string[]>(["", "", "", "", ""]);
  const [error, setError] = useState(false);
  const [floatingItems, setFloatingItems] = useState<FloatingItem[]>([]);

  // Generate floating items once on mount
  useEffect(() => {
    const items: FloatingItem[] = [];

    // 15 hearts
    for (let i = 0; i < 15; i++) {
      const startX = Math.random() * 90 + 5;
      const startY = Math.random() * 90 + 5;
      const r = Math.random() * 360;
      items.push({
        id: `heart-${i}`,
        type: "heart",
        pathX: [`${startX}%`, `${Math.random() * 90 + 5}%`, `${Math.random() * 90 + 5}%`, `${startX}%`],
        pathY: [`${startY}%`, `${Math.random() * 90 + 5}%`, `${Math.random() * 90 + 5}%`, `${startY}%`],
        pathRotate: [r, r + 45, r - 45, r],
        scale: 0.5 + Math.random() * 0.8,
        duration: 25 + Math.random() * 25,
        delay: Math.random() * -30, // negative delay pre-warms the animation
      });
    }

    // 8 photos (fully contained, show full dimensions)
    const shuffledPhotos = [...PUBLIC_PHOTOS].sort(() => 0.5 - Math.random());
    const selectedPhotos = shuffledPhotos.slice(0, 8);
    selectedPhotos.forEach((photo, i) => {
      const startX = Math.random() * 70 + 15;
      const startY = Math.random() * 70 + 15;
      const r = (Math.random() - 0.5) * 24;
      items.push({
        id: `photo-${i}`,
        type: "photo",
        src: photo,
        pathX: [`${startX}%`, `${Math.random() * 70 + 15}%`, `${Math.random() * 70 + 15}%`, `${startX}%`],
        pathY: [`${startY}%`, `${Math.random() * 70 + 15}%`, `${Math.random() * 70 + 15}%`, `${startY}%`],
        pathRotate: [r, r + 10, r - 10, r],
        scale: 0.75 + Math.random() * 0.35,
        duration: 35 + Math.random() * 30,
        delay: Math.random() * -40,
      });
    });

    setFloatingItems(items);
  }, []);

  const handleInputChange = (idx: number, val: string) => {
    setError(false);
    const updated = [...inputs];
    updated[idx] = val;
    setInputs(updated);
  };

  const checkPassword = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanInputs = inputs.map((v) => v.trim().toLowerCase());
    const expected = ["i", "love", "you", "so", "much"];

    // Check if sorted values match sorted expected values
    const sortedExpected = [...expected].sort();
    const sortedInputs = [...cleanInputs].sort();

    const isCorrect =
      sortedExpected.length === sortedInputs.length &&
      sortedExpected.every((val, index) => val === sortedInputs[index]);

    if (isCorrect) {
      localStorage.setItem("is_logged_in", "true");
      onLoginSuccess();
    } else {
      setError(true);
      // Subtle shake / flash effect
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="relative w-full h-dvh overflow-hidden bg-[#0a0604] text-[#f7efe2] flex flex-col items-center justify-center p-6 select-none">

      {/* ── BACKGROUND ORBS ── */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute w-[500px] h-[500px] rounded-full bg-[rgba(255,105,180,0.08)] -top-24 -left-20 blur-[130px]" />
        <div className="absolute w-[500px] h-[500px] rounded-full bg-[rgba(123,111,255,0.06)] -bottom-20 -right-20 blur-[130px]" />
      </div>

      {/* ── FLOATING ELEMENTS ── */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        {floatingItems.map((item) => {
          if (item.type === "heart") {
            return (
              <motion.div
                key={item.id}
                animate={{
                  left: item.pathX,
                  top: item.pathY,
                  rotate: item.pathRotate,
                }}
                transition={{
                  duration: item.duration,
                  delay: item.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{
                  position: "absolute",
                  transform: "translate(-50%, -50%)",
                  scale: item.scale,
                }}
                className="text-pink-500/20 drop-shadow-[0_0_8px_rgba(255,105,180,0.3)] text-3xl"
              >
                ♥
              </motion.div>
            );
          } else {
            return (
              <motion.div
                key={item.id}
                animate={{
                  left: item.pathX,
                  top: item.pathY,
                  rotate: item.pathRotate,
                }}
                transition={{
                  duration: item.duration,
                  delay: item.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{
                  position: "absolute",
                  transform: "translate(-50%, -50%)",
                  scale: item.scale,
                }}
                className="p-2 bg-black rounded-md shadow-2xl border border-white/10 pointer-events-auto hover:z-50 hover:scale-[1.3] transition-transform duration-300 w-32 md:w-40"
              >
                <div className="relative w-full aspect-[4/3] rounded bg-black/5 overflow-hidden">
                  <Image
                    src={item.src!}
                    alt="Memory"
                    fill
                    className="object-contain" // Ensures full dimension, no cutting
                    unoptimized
                  />
                </div>
              </motion.div>
            );
          }
        })}
      </div>

      {/* ── PASSCODE DIALOG ── */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-20 w-full max-w-lg bg-black/45 backdrop-blur-xl rounded-3xl border border-white/10 p-8 md:p-10 text-center shadow-3xl"
      >
        <h1 className="font-cormorant italic font-light text-[36px] md:text-[48px] leading-tight tracking-[0.02em] text-[#f7efe2] mb-1">
          5 MWUAHS?
        </h1>
        <p className="text-[11px] tracking-[0.15em] uppercase text-white/50 mb-8">
          Secret ;pp you know the meaning of the 5 mwuahss! duh ;p
        </p>

        <form onSubmit={checkPassword} className="flex flex-col items-center gap-6">
          <div className="grid grid-cols-5 gap-2 md:gap-3 w-full">
            {inputs.map((val, idx) => (
              <input
                key={idx}
                type="text"
                value={val}
                maxLength={20}
                required
                onChange={(e) => handleInputChange(idx, e.target.value)}
                placeholder={`#${idx + 1}`}
                className={`w-full text-center py-3 px-1 rounded-xl text-base md:text-lg font-medium outline-none transition-all duration-300 bg-white/5 border text-white placeholder-white/25
                  ${error
                    ? "border-red-500/60 bg-red-950/20 shadow-[0_0_12px_rgba(239,68,68,0.2)] animate-pulse"
                    : "border-white/15 focus:border-pink-500/50 focus:bg-white/10 focus:shadow-[0_0_15px_rgba(236,72,153,0.15)]"
                  }
                `}
              />
            ))}
          </div>

          {error && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-red-400 text-xs tracking-wider uppercase font-medium mt-1"
            >
              Mwuah sequence is wrong bleh!
            </motion.p>
          )}

          <button
            type="submit"
            className="mt-4 px-8 py-3 rounded-full text-xs font-semibold tracking-[0.2em] uppercase bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 hover:shadow-pink-500/20"
          >
            click me if you miss me
          </button>
        </form>
      </motion.div>
    </div>
  );
}

