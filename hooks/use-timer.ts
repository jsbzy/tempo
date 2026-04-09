"use client";

import { useState, useRef, useCallback, useEffect } from "react";

interface TimerState {
  elapsed: number; // seconds elapsed
  running: boolean;
}

export function useTimer(active: boolean = true) {
  const [state, setState] = useState<TimerState>({ elapsed: 0, running: false });
  const startTimeRef = useRef<number>(0);
  const elapsedAtPauseRef = useRef<number>(0);
  const rafRef = useRef<number>(0);

  const tick = useCallback(() => {
    const now = performance.now();
    const elapsed =
      elapsedAtPauseRef.current + (now - startTimeRef.current) / 1000;
    setState((s) => ({ ...s, elapsed }));
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const start = useCallback(() => {
    startTimeRef.current = performance.now();
    setState((s) => ({ ...s, running: true }));
    rafRef.current = requestAnimationFrame(tick);
  }, [tick]);

  const pause = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    elapsedAtPauseRef.current = state.elapsed;
    setState((s) => ({ ...s, running: false }));
  }, [state.elapsed]);

  const reset = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    elapsedAtPauseRef.current = 0;
    setState({ elapsed: 0, running: false });
  }, []);

  const toggle = useCallback(() => {
    if (state.running) {
      pause();
    } else {
      start();
    }
  }, [state.running, start, pause]);

  // Cleanup on unmount or when inactive
  useEffect(() => {
    if (!active && state.running) {
      cancelAnimationFrame(rafRef.current);
    }
    return () => cancelAnimationFrame(rafRef.current);
  }, [active, state.running]);

  return { ...state, start, pause, reset, toggle };
}
