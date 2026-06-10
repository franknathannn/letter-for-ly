"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import clsx from "clsx";
import type { LineState } from "@/hooks/useLyricSync";
import type { Theme } from "@/types";

interface Props {
  text: string;
  italic?: boolean;
  lineState: LineState;
  theme: Theme;
  onClick?: () => void;
}

export default function LyricLine({ text, italic, lineState, theme, onClick }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (lineState === "active" && ref.current) {
      const el = ref.current;
      const container = el.closest(".lyric-scroll");
      if (container) {
        // Calculate the target scrollTop to center the active element in the container
        const containerHeight = container.clientHeight;
        const elOffsetTop = el.offsetTop;
        const elHeight = el.clientHeight;
        const targetScrollTop = elOffsetTop - (containerHeight / 2) + (elHeight / 2);
        
        container.scrollTo({
          top: targetScrollTop,
          behavior: "smooth"
        });
      } else {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  }, [lineState]);

  const isAy = theme === "ay";

  return (
    <motion.div
      ref={ref}
      onClick={onClick}
      animate={{
        opacity:
          lineState === "active" ? 1 :
          lineState === "past"   ? 0.65 : 0.4,
        scale: lineState === "active" ? 1.025 : 1,
      }}
      transition={{ duration: 0.32, ease: "easeOut" }}
      className={clsx(
        "block font-cormorant font-light leading-relaxed tracking-wide transition-colors duration-300 select-none",
        "text-[clamp(15px,2vw,19px)]",
        italic && "italic",
        isAy ? "text-ay-text" : "text-ft-text",
        lineState === "active" && [
          "text-[clamp(17px,2.4vw,21px)] font-medium",
          isAy
            ? "[text-shadow:0_0_22px_rgba(123,111,255,0.7)]"
            : "font-normal",
        ]
      )}
    >
      {text}
    </motion.div>
  );
}
