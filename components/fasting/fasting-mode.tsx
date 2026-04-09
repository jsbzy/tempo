"use client";

import { useState, useEffect } from "react";
import { useFasting } from "@/hooks/use-fasting";
import { FastingDisplay } from "./fasting-display";
import { FastingHistory } from "./fasting-history";
import { formatDuration } from "@/lib/time";
import { FASTING_PRESETS } from "@/lib/constants";

interface FastingModeProps {
  active: boolean;
}

export function FastingMode({ active }: FastingModeProps) {
  const {
    active: fasting,
    startedAt,
    targetHours,
    elapsedMs,
    remainingMs,
    history,
    startFast,
    endFast,
    adjustStart,
  } = useFasting();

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
            Fasting{targetHours ? ` \u00b7 ${targetHours}h` : ""}
          </span>

          {/* Elapsed/countdown time */}
          <FastingDisplay
            elapsedMs={elapsedMs}
            remainingMs={remainingMs}
            targetHours={targetHours}
            startedAt={startedAt}
            onAdjustStart={adjustStart}
          />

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
          {/* Preset pills */}
          <div className="flex gap-3">
            {FASTING_PRESETS.map((preset) => (
              <button
                key={preset.label}
                onClick={() => startFast(preset.fastHours)}
                className="px-4 py-2 rounded-full border transition-all"
                style={{
                  borderColor: "var(--fg)",
                  color: "var(--fg)",
                  fontSize: 13,
                  fontWeight: 500,
                  opacity: 0.8,
                }}
              >
                {preset.label}
              </button>
            ))}
          </div>

          {/* Freestyle button */}
          <button
            onClick={() => startFast()}
            className="font-normal transition-opacity"
            style={{ fontSize: 13, color: "var(--muted)" }}
          >
            or freestyle
          </button>

          {/* Last fast info */}
          {lastFast && (
            <span
              className="font-normal"
              style={{ fontSize: 12, color: "var(--muted)", opacity: 0.5 }}
            >
              Last fast: {formatDuration(lastFast.durationMs)}
            </span>
          )}

          {/* History */}
          <FastingHistory sessions={history} />
        </>
      )}
    </div>
  );
}
