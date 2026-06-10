"use client";

import { useMemo } from "react";
import type { LyricLine } from "@/types";

export type LineState = "future" | "past" | "active";

export function useLyricSync(lines: LyricLine[], currentTime: number) {
  const activeIdx = useMemo(() => {
    let idx = -1;
    for (let i = 0; i < lines.length; i++) {
      const t = lines[i].t;
      if (t !== null && t <= currentTime) idx = i;
    }
    return idx;
  }, [lines, currentTime]);

  const getState = (i: number): LineState => {
    if (i === activeIdx) return "active";
    if (i < activeIdx)   return "past";
    return "future";
  };

  return { activeIdx, getState };
}
