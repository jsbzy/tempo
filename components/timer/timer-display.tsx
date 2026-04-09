"use client";

import { formatTime } from "@/lib/time";

interface TimerDisplayProps {
  seconds: number;
  label?: string;
  sublabel?: string;
}

export function TimerDisplay({ seconds, label, sublabel }: TimerDisplayProps) {
  return (
    <div className="flex flex-col items-center gap-2">
      {label && (
        <span
          className="font-medium uppercase tracking-widest"
          style={{ fontSize: 11, color: "var(--muted)" }}
        >
          {label}
        </span>
      )}
      <span
        className="font-light tabular-nums"
        style={{
          fontSize: "clamp(64px, 18vw, 80px)",
          lineHeight: 1,
          letterSpacing: "-0.02em",
          textShadow: "var(--glow)",
        }}
      >
        {formatTime(Math.ceil(seconds))}
      </span>
      {sublabel && (
        <span
          className="font-normal"
          style={{ fontSize: 13, color: "var(--muted)" }}
        >
          {sublabel}
        </span>
      )}
    </div>
  );
}
