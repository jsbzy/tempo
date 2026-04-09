"use client";

import type { Mode } from "@/lib/types";

interface ModeDotsProps {
  activeMode: Mode;
  onSelect: (mode: Mode) => void;
}

export function ModeDots({ activeMode, onSelect }: ModeDotsProps) {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-50">
      {([0, 1, 2] as Mode[]).map((i) => (
        <button
          key={i}
          onClick={() => onSelect(i)}
          className="w-8 h-8 flex items-center justify-center"
          aria-label={`Mode ${i + 1}`}
        >
          <div
            className="w-2 h-2 rounded-full transition-all duration-300"
            style={{
              background: i === activeMode ? "var(--fg)" : "var(--muted)",
              opacity: i === activeMode ? 1 : 0.3,
            }}
          />
        </button>
      ))}
    </div>
  );
}
