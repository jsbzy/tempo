"use client";

import { useState, useCallback } from "react";

interface FastingDisplayProps {
  elapsedMs: number;
  remainingMs: number | null;
  targetHours: number | null;
  startedAt: string | null;
  onAdjustStart?: (newStartedAt: string) => void;
}

export function FastingDisplay({
  elapsedMs,
  remainingMs,
  targetHours,
  startedAt,
  onAdjustStart,
}: FastingDisplayProps) {
  const pad = (n: number) => n.toString().padStart(2, "0");

  // Primary display: countdown if target, count up if freestyle
  const displayMs = remainingMs !== null ? remainingMs : elapsedMs;
  const hours = Math.floor(displayMs / 3600000);
  const minutes = Math.floor((displayMs % 3600000) / 60000);
  const seconds = Math.floor((displayMs % 60000) / 1000);

  // Secondary: elapsed time when in countdown mode
  const elapsedHours = Math.floor(elapsedMs / 3600000);
  const elapsedMinutes = Math.floor((elapsedMs % 3600000) / 60000);

  const isComplete = remainingMs !== null && remainingMs <= 0;

  const [editing, setEditing] = useState(false);
  const [editHour, setEditHour] = useState("");
  const [editMinute, setEditMinute] = useState("");
  const [editAmPm, setEditAmPm] = useState<"AM" | "PM">("AM");

  const startTime = startedAt
    ? new Date(startedAt).toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
      })
    : null;

  const openEditor = useCallback(() => {
    if (!startedAt || !onAdjustStart) return;
    const d = new Date(startedAt);
    const h = d.getHours();
    setEditHour(String(h % 12 || 12));
    setEditMinute(pad(d.getMinutes()));
    setEditAmPm(h >= 12 ? "PM" : "AM");
    setEditing(true);
  }, [startedAt, onAdjustStart]);

  const saveEdit = useCallback(() => {
    if (!startedAt || !onAdjustStart) return;
    let h = parseInt(editHour) || 12;
    const m = parseInt(editMinute) || 0;
    if (editAmPm === "PM" && h !== 12) h += 12;
    if (editAmPm === "AM" && h === 12) h = 0;

    const d = new Date(startedAt);
    d.setHours(h, m, 0, 0);

    if (d.getTime() > Date.now()) {
      d.setDate(d.getDate() - 1);
    }

    onAdjustStart(d.toISOString());
    setEditing(false);
  }, [startedAt, onAdjustStart, editHour, editMinute, editAmPm]);

  return (
    <div className="flex flex-col items-center gap-3">
      {/* Countdown/countup label */}
      {remainingMs !== null && !isComplete && (
        <span
          className="font-medium uppercase tracking-widest"
          style={{ fontSize: 11, color: "var(--muted)" }}
        >
          remaining
        </span>
      )}
      {isComplete && (
        <span
          className="font-medium uppercase tracking-widest"
          style={{ fontSize: 11, color: "var(--sun-gold)" }}
        >
          Complete
        </span>
      )}

      {/* Main time */}
      <span
        className="font-light tabular-nums"
        style={{
          fontSize: "clamp(64px, 18vw, 80px)",
          lineHeight: 1,
          letterSpacing: "-0.02em",
          textShadow: "var(--glow)",
          opacity: isComplete ? 0.4 : 1,
        }}
      >
        {hours}:{pad(minutes)}:{pad(seconds)}
      </span>

      {/* Secondary info line */}
      {remainingMs !== null && !isComplete && (
        <span
          className="font-normal tabular-nums"
          style={{ fontSize: 13, color: "var(--muted)" }}
        >
          {elapsedHours}h {pad(elapsedMinutes)}m of {targetHours}h
        </span>
      )}

      {/* Since time (tappable to edit) */}
      {startTime && !editing && (
        <button
          onClick={openEditor}
          className="font-normal transition-opacity"
          style={{ fontSize: 13, color: "var(--muted)", opacity: onAdjustStart ? 1 : 0.7 }}
        >
          since {startTime}
        </button>
      )}

      {editing && (
        <div className="flex items-center gap-2">
          <input
            type="text"
            inputMode="numeric"
            value={editHour}
            onChange={(e) => setEditHour(e.target.value.replace(/\D/g, "").slice(0, 2))}
            className="w-8 text-center bg-transparent border-b outline-none tabular-nums"
            style={{ fontSize: 13, color: "var(--fg)", borderColor: "var(--muted)" }}
          />
          <span style={{ fontSize: 13, color: "var(--muted)" }}>:</span>
          <input
            type="text"
            inputMode="numeric"
            value={editMinute}
            onChange={(e) => setEditMinute(e.target.value.replace(/\D/g, "").slice(0, 2))}
            className="w-8 text-center bg-transparent border-b outline-none tabular-nums"
            style={{ fontSize: 13, color: "var(--fg)", borderColor: "var(--muted)" }}
          />
          <button
            onClick={() => setEditAmPm(editAmPm === "AM" ? "PM" : "AM")}
            className="px-1.5 py-0.5 rounded font-medium"
            style={{
              fontSize: 11,
              color: "var(--fg)",
              background: "transparent",
              border: "1px solid var(--muted)",
              opacity: 0.6,
            }}
          >
            {editAmPm}
          </button>
          <button
            onClick={saveEdit}
            className="px-2 py-0.5 rounded font-medium"
            style={{ fontSize: 11, color: "var(--fg)", opacity: 0.8 }}
          >
            Done
          </button>
        </div>
      )}
    </div>
  );
}
