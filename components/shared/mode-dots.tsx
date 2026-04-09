"use client";

import type { Mode } from "@/lib/types";

interface ModeDotsProps {
  activeMode: Mode;
}

export function ModeDots({ activeMode }: ModeDotsProps) {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-50">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="w-2 h-2 rounded-full transition-all duration-300"
          style={{
            background: i === activeMode ? "var(--fg)" : "var(--muted)",
            opacity: i === activeMode ? 1 : 0.3,
          }}
        />
      ))}
    </div>
  );
}
