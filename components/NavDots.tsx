"use client";

import clsx from "clsx";

interface Props {
  current: number;
  songs: string[];
  onChange: (idx: number) => void;
}

export default function NavDots({ current, songs, onChange }: Props) {
  return (
    <div className="fixed bottom-[clamp(16px,3vh,28px)] left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 bg-[rgba(20,15,30,0.55)] backdrop-blur-md border border-white/10 rounded-full px-5 py-[9px]">
      <button
        onClick={() => onChange(current === 0 ? songs.length - 1 : current - 1)}
        aria-label="Previous"
        className="bg-transparent border-none text-white/55 text-base cursor-pointer px-0.5 leading-none hover:text-white transition-colors"
      >
        ←
      </button>

      {songs.map((name, i) => (
        <button
          key={name}
          onClick={() => onChange(i)}
          aria-label={name}
          className={clsx(
            "w-[7px] h-[7px] rounded-full border-none cursor-pointer transition-all duration-300",
            i === current ? "bg-white scale-[1.35]" : "bg-white/22"
          )}
        />
      ))}

      <span className="text-[10px] tracking-widest uppercase text-white/55 min-w-[72px] text-center">
        {songs[current]}
      </span>

      <button
        onClick={() => onChange(current === songs.length - 1 ? 0 : current + 1)}
        aria-label="Next"
        className="bg-transparent border-none text-white/55 text-base cursor-pointer px-0.5 leading-none hover:text-white transition-colors"
      >
        →
      </button>
    </div>
  );
}
