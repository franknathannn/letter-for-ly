"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Panel from "@/components/Panel";
import NavDots from "@/components/NavDots";
import EditsPage from "@/components/EditsPage";
import Dashboard from "@/components/Dashboard";
import type { SongData } from "@/types";

import ayData from "@/data/about-you.json";
import ftData from "@/data/fortnight.json";

const SONGS: SongData[] = [ayData as SongData, ftData as SongData];
const LABELS = ["About You", "Fortnight", "Our Edits"];

export default function Home() {
  const [current, setCurrent] = useState(0);
  const [showLoader, setShowLoader] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Initialize and check login/session status + page restoration
  useEffect(() => {
    // Check if the tab/session is fresh
    const sessionActive = sessionStorage.getItem("session_active");
    if (!sessionActive) {
      // Tab/browser was closed, clear login state to force re-login
      localStorage.removeItem("is_logged_in");
      sessionStorage.setItem("session_active", "true");
    }

    const loggedIn = localStorage.getItem("is_logged_in") === "true";
    setIsLoggedIn(loggedIn);

    if (loggedIn) {
      const savedPage = localStorage.getItem("current_page_idx");
      if (savedPage !== null) {
        const parsed = parseInt(savedPage, 10);
        if (!isNaN(parsed) && parsed >= 0 && parsed < LABELS.length) {
          setCurrent(parsed);
        }
      }
    }

    // Hide loader after loading has finished
    const t = setTimeout(() => setShowLoader(false), 1500);
    return () => clearTimeout(t);
  }, []);

  // switch between songs/pages with looping
  const goTo = useCallback((idx: number) => {
    let target = idx;
    if (idx < 0) {
      target = LABELS.length - 1;
    } else if (idx >= LABELS.length) {
      target = 0;
    }
    setCurrent(target);
    localStorage.setItem("current_page_idx", target.toString());
  }, []);

  useEffect(() => {
    if (!isLoggedIn) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goTo(current + 1);
      if (e.key === "ArrowLeft")  goTo(current - 1);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [current, goTo, isLoggedIn]);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    // Restore page if it was stored
    const savedPage = localStorage.getItem("current_page_idx");
    if (savedPage !== null) {
      const parsed = parseInt(savedPage, 10);
      if (!isNaN(parsed) && parsed >= 0 && parsed < LABELS.length) {
        setCurrent(parsed);
      }
    }
  };

  return (
    <main className="w-full h-dvh overflow-hidden relative">
      <AnimatePresence>
        {!isLoggedIn ? (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-50"
          >
            <Dashboard onLoginSuccess={handleLoginSuccess} />
          </motion.div>
        ) : (
          <motion.div
            key="app-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="w-full h-full"
          >
            {/* ── LOADER ── */}
            <AnimatePresence>
              {showLoader && (
                <motion.div
                  key="loader"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="fixed inset-0 z-[999] bg-[#0d0d12] flex flex-col items-center justify-center gap-4"
                >
                  <p className="font-cormorant italic text-[28px] font-light text-[rgba(232,228,255,0.8)] tracking-[0.04em]">
                    About You × Fortnight
                  </p>
                  <div className="w-[120px] h-px bg-[rgba(123,111,255,0.15)] rounded-full overflow-hidden">
                    <div className="h-full bg-[#7b6fff] loader-fill" />
                  </div>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[rgba(123,111,255,0.45)]">
                    loading…
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* ── STAGE ── */}
            <motion.div
              className="flex w-[300vw] h-full"
              animate={{ x: `${current * -100}vw` }}
              transition={{ type: "tween", ease: [0.77, 0, 0.175, 1], duration: 0.72 }}
            >
              {SONGS.map((song, i) => (
                <Panel key={song.id} song={song} isActive={i === current} />
              ))}
              <EditsPage isActive={current === 2} />
            </motion.div>

            {/* ── NAV ── */}
            <NavDots current={current} songs={LABELS} onChange={goTo} />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}


