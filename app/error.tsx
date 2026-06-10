'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#0d0d12] text-white p-6 text-center">
      <h2 className="text-2xl font-bold mb-4 font-cormorant italic text-red-400">
        Something went wrong!
      </h2>
      <p className="text-xs text-neutral-400 max-w-md mb-6 leading-relaxed">
        {error.message || "An unexpected error occurred while playing your romantic presentation."}
      </p>
      <button
        onClick={() => reset()}
        className="px-5 py-2.5 bg-neutral-800 border border-neutral-700 rounded-full text-xs uppercase tracking-widest hover:bg-neutral-700 transition"
      >
        Try again
      </button>
    </div>
  );
}
