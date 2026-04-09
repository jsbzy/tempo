"use client";

import { formatDuration, formatDate } from "@/lib/time";
import type { FastingSession } from "@/lib/types";

interface FastingHistoryProps {
  sessions: FastingSession[];
}

export function FastingHistory({ sessions }: FastingHistoryProps) {
  if (sessions.length === 0) return null;

  return (
    <div className="w-full max-w-xs">
      <div
        className="uppercase tracking-widest mb-4 text-center"
        style={{ fontSize: 10, color: "var(--muted)", fontWeight: 500 }}
      >
        Recent
      </div>
      <div className="flex flex-col gap-2">
        {sessions.slice(0, 5).map((session) => (
          <div
            key={session.id}
            className="flex justify-between items-center"
            style={{ fontSize: 13, color: "var(--muted)" }}
          >
            <span>{formatDate(session.startedAt)}</span>
            <span className="font-medium" style={{ color: "var(--fg)", opacity: 0.7 }}>
              {formatDuration(session.durationMs)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
