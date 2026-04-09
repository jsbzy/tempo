"use client";

interface FastingDisplayProps {
  elapsedMs: number;
  startedAt: string | null;
}

export function FastingDisplay({ elapsedMs, startedAt }: FastingDisplayProps) {
  const hours = Math.floor(elapsedMs / 3600000);
  const minutes = Math.floor((elapsedMs % 3600000) / 60000);
  const seconds = Math.floor((elapsedMs % 60000) / 1000);

  const pad = (n: number) => n.toString().padStart(2, "0");

  const startTime = startedAt
    ? new Date(startedAt).toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
      })
    : null;

  return (
    <div className="flex flex-col items-center gap-3">
      <span
        className="font-light tabular-nums"
        style={{
          fontSize: "clamp(64px, 18vw, 80px)",
          lineHeight: 1,
          letterSpacing: "-0.02em",
          textShadow: "var(--glow)",
        }}
      >
        {hours}:{pad(minutes)}:{pad(seconds)}
      </span>
      {startTime && (
        <span
          className="font-normal"
          style={{ fontSize: 13, color: "var(--muted)" }}
        >
          since {startTime}
        </span>
      )}
    </div>
  );
}
