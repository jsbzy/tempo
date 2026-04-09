"use client";

import { useCallback, useRef, useState, useEffect } from "react";
import { storage } from "@/lib/storage";
import { STORAGE_KEYS, DEFAULT_SETTINGS } from "@/lib/constants";

type ToneType = "tick" | "complete" | "done";

const TONE_CONFIG: Record<ToneType, { frequency: number; duration: number }> = {
  tick: { frequency: 440, duration: 80 },
  complete: { frequency: 660, duration: 150 },
  done: { frequency: 880, duration: 300 },
};

export function useAudio() {
  const ctxRef = useRef<AudioContext | null>(null);
  const [enabled, setEnabled] = useState(() => {
    const settings = storage.get<{ audioEnabled: boolean }>(STORAGE_KEYS.settings);
    return settings?.audioEnabled ?? DEFAULT_SETTINGS.audioEnabled;
  });

  useEffect(() => {
    const settings = storage.get<Record<string, unknown>>(STORAGE_KEYS.settings) || {};
    storage.set(STORAGE_KEYS.settings, { ...settings, audioEnabled: enabled });
  }, [enabled]);

  const getContext = useCallback(() => {
    if (!ctxRef.current) {
      ctxRef.current = new AudioContext();
    }
    if (ctxRef.current.state === "suspended") {
      ctxRef.current.resume();
    }
    return ctxRef.current;
  }, []);

  const play = useCallback(
    (type: ToneType) => {
      if (!enabled) return;
      try {
        const ctx = getContext();
        const { frequency, duration } = TONE_CONFIG[type];

        const oscillator = ctx.createOscillator();
        const gain = ctx.createGain();

        oscillator.type = "sine";
        oscillator.frequency.value = frequency;

        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(
          0.001,
          ctx.currentTime + duration / 1000
        );

        oscillator.connect(gain);
        gain.connect(ctx.destination);

        oscillator.start();
        oscillator.stop(ctx.currentTime + duration / 1000);
      } catch {
        // Audio not available
      }
    },
    [enabled, getContext]
  );

  const toggle = useCallback(() => setEnabled((e) => !e), []);

  return { enabled, toggle, play };
}
