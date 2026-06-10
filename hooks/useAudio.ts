"use client";

import { useRef, useState, useCallback, useEffect } from "react";

export interface AudioState {
  playing: boolean;
  currentTime: number;
  duration: number;
  loaded: boolean;
  trackName: string;
}

export function useAudio() {
  const howlRef = useRef<any>(null);
  const rafRef  = useRef<number>(0);
  const [state, setState] = useState<AudioState>({
    playing: false,
    currentTime: 0,
    duration: 0,
    loaded: false,
    trackName: "",
  });

  const tick = useCallback(() => {
    if (!howlRef.current) return;
    const ct = howlRef.current.seek() as number;
    setState(s => ({ ...s, currentTime: typeof ct === "number" ? ct : s.currentTime }));
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const stopTick = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
  }, []);

  const load = useCallback((url: string, name: string) => {
    stopTick();
    if (howlRef.current) { howlRef.current.unload(); howlRef.current = null; }

    // dynamic import so Howler never runs on the server
    import("howler").then(({ Howl }) => {
      const h = new Howl({
        src: [url],
        html5: true,
        onload() {
          setState(s => ({ ...s, duration: h.duration(), loaded: true, trackName: name }));
        },
        onend() {
          setState(s => ({ ...s, playing: false }));
          stopTick();
        },
      });
      howlRef.current = h;
    });
  }, [stopTick]);

  const toggle = useCallback(() => {
    const h = howlRef.current;
    if (!h) return;
    if (h.playing()) {
      h.pause();
      stopTick();
      setState(s => ({ ...s, playing: false }));
    } else {
      h.play();
      rafRef.current = requestAnimationFrame(tick);
      setState(s => ({ ...s, playing: true }));
    }
  }, [tick, stopTick]);

  const seek = useCallback((seconds: number) => {
    const h = howlRef.current;
    if (!h) return;
    h.seek(seconds);
    setState(s => ({ ...s, currentTime: seconds }));
  }, []);

  const seekRel = useCallback((delta: number) => {
    const h = howlRef.current;
    if (!h) return;
    const next = Math.max(0, Math.min(h.duration(), (h.seek() as number) + delta));
    h.seek(next);
  }, []);

  useEffect(() => () => { stopTick(); howlRef.current?.unload(); }, [stopTick]);

  return { state, load, toggle, seek, seekRel };
}
