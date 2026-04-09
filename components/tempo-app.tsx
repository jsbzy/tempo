"use client";

import { useState, useCallback, useEffect } from "react";
import { useSwipe } from "@/hooks/use-swipe";
import { useWakeLock } from "@/hooks/use-wake-lock";
import { ClockMode } from "./clock/clock-mode";
import { TimerMode } from "./timer/timer-mode";
import { FastingMode } from "./fasting/fasting-mode";
import { ModeDots } from "./shared/mode-dots";
import type { Mode } from "@/lib/types";
import { storage } from "@/lib/storage";
import { STORAGE_KEYS, DEFAULT_SETTINGS } from "@/lib/constants";

export function TempoApp() {
  const [mounted, setMounted] = useState(false);
  const [activeMode, setActiveModeState] = useState<Mode>(0);

  useEffect(() => {
    const settings = storage.get<{ lastMode: Mode }>(STORAGE_KEYS.settings);
    if (settings?.lastMode) setActiveModeState(settings.lastMode);
    setMounted(true);
  }, []);

  const setActiveMode = useCallback((mode: Mode) => {
    setActiveModeState(mode);
    const settings = storage.get<Record<string, unknown>>(STORAGE_KEYS.settings) || {};
    storage.set(STORAGE_KEYS.settings, { ...settings, lastMode: mode });
  }, []);

  const swipeHandlers = useSwipe(activeMode, setActiveMode);

  // Keep screen on when clock is active
  useWakeLock(activeMode === 0);

  if (!mounted) {
    return <div className="h-dvh w-screen" style={{ background: "var(--bg)" }} />;
  }

  return (
    <div className="h-dvh w-screen overflow-hidden" {...swipeHandlers}>
      {/* Mode container */}
      <div
        className="flex h-full"
        style={{
          width: "300vw",
          transform: `translateX(-${activeMode * 100}vw)`,
          transition: "transform 400ms cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <ClockMode active={activeMode === 0} />
        <TimerMode active={activeMode === 1} />
        <FastingMode active={activeMode === 2} />
      </div>

      {/* Page indicator */}
      <ModeDots activeMode={activeMode} onSelect={setActiveMode} />
    </div>
  );
}
