"use client";

import { useState, useEffect } from "react";
import { useFasting } from "@/hooks/use-fasting";
import { FastingDisplay } from "./fasting-display";
import { FastingHistory } from "./fasting-history";
import { formatDuration } from "@/lib/time";

interface FastingModeProps {
  active: boolean;
}

export function FastingMode({ active }: FastingModeProps) {
  const { active: fasting, startedAt, elapsedMs, history, startFast, endFast, adjustStart } =
    useFasting();

  // Update elapsed time every second when active
  const [, setTick] = useState(0);
  useEffect(() => {
    if (!active || !fasting) return;
    const id = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, [active, fasting]);

  const lastFast = history[0];

  return (
    <div className="w-screen h-full flex flex-col items-center justify-center gap-6 px-8 pb-16">
      {fasting ? (
        <>
          {/* Fasting label */}
          <span
            className="uppercase tracking-widest font-medium"
            style={{ fontSize: 12, color: "var(--muted)" }}
          >
            Fasting
          </span>

          {/* Elapsed time */}
          <FastingDisplay elapsedMs={elapsedMs} startedAt={startedAt} onAdjustStart={adjustStart} />

          {/* End fast button */}
          <button
            onClick={endFast}
            className="px-6 py-3 rounded-full border transition-all"
            style={{
              borderColor: "var(--fg)",
              color: "var(--fg)",
              fontSize: 13,
              fontWeight: 500,
              opacity: 0.8,
            }}
          >
            End fast
          </button>
        </>
      ) : (
        <>
          {/* Idle state */}
          <div className="flex flex-col items-center gap-4">
            {lastFast && (
              <span
                className="font-normal"
                style={{ fontSize: 13, color: "var(--muted)" }}
              >
                Last fast: {formatDuration(lastFast.durationMs)}
              </span>
            )}

            <button
              onClick={startFast}
              className="px-6 py-3 rounded-full border transition-all"
              style={{
                borderColor: "var(--fg)",
                color: "var(--fg)",
                fontSize: 13,
                fontWeight: 500,
                opacity: 0.8,
              }}
            >
              Start fast
            </button>

            <span
              style={{ fontSize: 12, color: "var(--muted)", opacity: 0.5 }}
            >
              Tap when you finish eating
            </span>
          </div>

          {/* History */}
          <FastingHistory sessions={history} />
        </>
      )}
    </div>
  );
}
