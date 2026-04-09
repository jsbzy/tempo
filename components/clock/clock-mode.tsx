"use client";

import { useState, useCallback, useEffect } from "react";
import { useClock } from "@/hooks/use-clock";
import { useLocation } from "@/hooks/use-location";
import { useSun } from "@/hooks/use-sun";
import { useTheme } from "@/hooks/use-theme";
import { formatClockTime, formatAmPm } from "@/lib/time";
import { DaylightArc } from "./daylight-arc";
import { SunTimes } from "./sun-times";

interface ClockModeProps {
  active: boolean;
}

export function ClockMode({ active }: ClockModeProps) {
  const now = useClock(active);
  const { location } = useLocation();
  const { sunrise, sunset, isDaytime, dayProgress } = useSun(
    location.lat,
    location.lng,
    now
  );
  useTheme(isDaytime);

  const [mounted, setMounted] = useState(false);
  const [showSunTimes, setShowSunTimes] = useState(false);

  useEffect(() => setMounted(true), []);

  const handleTap = useCallback(() => {
    setShowSunTimes(true);
  }, []);

  useEffect(() => {
    if (!showSunTimes) return;
    const id = setTimeout(() => setShowSunTimes(false), 3000);
    return () => clearTimeout(id);
  }, [showSunTimes]);

  if (!mounted) {
    return <div className="w-screen h-full" />;
  }

  return (
    <div
      className="w-screen h-full flex flex-col items-center justify-center gap-5 cursor-pointer pb-16"
      onClick={handleTap}
    >
      {/* Time */}
      <div className="flex items-baseline gap-3">
        <span
          className="font-light tabular-nums"
          style={{
            fontSize: "clamp(72px, 22vw, 96px)",
            lineHeight: 1,
            letterSpacing: "-0.02em",
            textShadow: "var(--glow)",
          }}
        >
          {formatClockTime(now)}
        </span>
        <span
          className="font-medium uppercase tracking-widest"
          style={{
            fontSize: 14,
            color: "var(--muted)",
          }}
        >
          {formatAmPm(now)}
        </span>
      </div>

      {/* Daylight arc */}
      <DaylightArc progress={dayProgress} isDaytime={isDaytime} />

      {/* Sun times (tap to reveal) */}
      <SunTimes sunrise={sunrise} sunset={sunset} visible={showSunTimes} />
    </div>
  );
}
