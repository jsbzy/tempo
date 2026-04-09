"use client";

import { useState, useCallback, useEffect } from "react";
import { storage } from "@/lib/storage";
import { STORAGE_KEYS, MAX_FASTING_HISTORY } from "@/lib/constants";
import type { FastingState, FastingSession } from "@/lib/types";

export function useFasting() {
  const [current, setCurrent] = useState<FastingState | null>(() => {
    return storage.get<FastingState>(STORAGE_KEYS.fastingCurrent);
  });

  const [history, setHistory] = useState<FastingSession[]>(() => {
    return storage.get<FastingSession[]>(STORAGE_KEYS.fastingHistory) || [];
  });

  // Sync to storage
  useEffect(() => {
    if (current) {
      storage.set(STORAGE_KEYS.fastingCurrent, current);
    } else {
      storage.remove(STORAGE_KEYS.fastingCurrent);
    }
  }, [current]);

  useEffect(() => {
    storage.set(STORAGE_KEYS.fastingHistory, history);
  }, [history]);

  const startFast = useCallback((targetHours?: number) => {
    const state: FastingState = {
      startedAt: new Date().toISOString(),
      active: true,
      targetHours,
    };
    setCurrent(state);
  }, []);

  const endFast = useCallback(() => {
    if (!current?.active) return;

    const now = new Date().toISOString();
    const session: FastingSession = {
      id: crypto.randomUUID(),
      startedAt: current.startedAt,
      endedAt: now,
      durationMs: Date.now() - new Date(current.startedAt).getTime(),
    };

    setHistory((prev) => {
      const updated = [session, ...prev].slice(0, MAX_FASTING_HISTORY);
      return updated;
    });
    setCurrent(null);
  }, [current]);

  const adjustStart = useCallback((newStartedAt: string) => {
    if (!current?.active) return;
    setCurrent({ ...current, startedAt: newStartedAt });
  }, [current]);

  const elapsedMs = current?.active
    ? Date.now() - new Date(current.startedAt).getTime()
    : 0;

  const targetMs = current?.targetHours
    ? current.targetHours * 3600000
    : null;

  const remainingMs = targetMs ? Math.max(0, targetMs - elapsedMs) : null;

  return {
    active: current?.active ?? false,
    startedAt: current?.startedAt ?? null,
    targetHours: current?.targetHours ?? null,
    elapsedMs,
    targetMs,
    remainingMs,
    history,
    startFast,
    endFast,
    adjustStart,
  };
}
