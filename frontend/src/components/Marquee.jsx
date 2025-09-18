import React from "react";

export default function Marquee() {
  return (
    <div className="relative w-full overflow-hidden border-y border-black/5 bg-gradient-to-r from-white to-white/40 py-4 dark:border-white/10 dark:from-neutral-950 dark:to-neutral-900">
      <div className="animate-[scroll_30s_linear_infinite] whitespace-nowrap text-sm opacity-80 [--tw:translateX(0)]">
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={i} className="mx-8 inline-flex items-center gap-3">
            <span className="inline-flex items-center rounded-full bg-black/5 px-2.5 py-0.5 text-xs font-medium dark:bg-white/5">NEW</span>
            <span>Exhibition • Collab • Limited Prints</span>
          </span>
        ))}
      </div>
      <style>{`
        @keyframes scroll { from { transform: translateX(0) } to { transform: translateX(-50%) } }
      `}</style>
    </div>
  );
}
