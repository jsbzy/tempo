"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import type { IntervalPhase } from "@/lib/types";

interface IntervalState {
  phase: IntervalPhase;
  currentRound: number;
  totalRounds: number;
  timeLeft: number; // seconds remaining in current phase
  running: boolean;
  finished: boolean;
  workSeconds: number;
  restSeconds: number;
}

interface IntervalCallbacks {
  onPhaseChange?: (phase: IntervalPhase) => void;
  onRoundComplete?: (round: number) => void;
  onFinished?: () => void;
}

export function useIntervalTimer(callbacks?: IntervalCallbacks) {
  const [state, setState] = useState<IntervalState>({
    phase: "work",
    currentRound: 1,
    totalRounds: 8,
    timeLeft: 30,
    running: false,
    finished: false,
    workSeconds: 30,
    restSeconds: 15,
  });

  const startTimeRef = useRef<number>(0);
  const timeLeftAtStartRef = useRef<number>(0);
  const rafRef = useRef<number>(0);
  const stateRef = useRef(state);
  const callbacksRef = useRef(callbacks);
  callbacksRef.current = callbacks;
  stateRef.current = state;

  const advancePhase = useCallback(() => {
    const s = stateRef.current;

    if (s.phase === "work") {
      // End of work phase
      if (s.currentRound >= s.totalRounds) {
        // All rounds done
        cancelAnimationFrame(rafRef.current);
        setState((prev) => ({ ...prev, running: false, finished: true, timeLeft: 0 }));
        callbacksRef.current?.onFinished?.();
        return;
      }
      // Switch to rest
      const restTime = s.restSeconds;
      setState((prev) => ({
        ...prev,
        phase: "rest",
        timeLeft: restTime,
      }));
      timeLeftAtStartRef.current = restTime;
      startTimeRef.current = performance.now();
      callbacksRef.current?.onPhaseChange?.("rest");
    } else {
      // End of rest phase — next round
      const nextRound = s.currentRound + 1;
      const workTime = s.workSeconds;
      setState((prev) => ({
        ...prev,
        phase: "work",
        currentRound: nextRound,
        timeLeft: workTime,
      }));
      timeLeftAtStartRef.current = workTime;
      startTimeRef.current = performance.now();
      callbacksRef.current?.onRoundComplete?.(nextRound);
      callbacksRef.current?.onPhaseChange?.("work");
    }
  }, []);

  const tick = useCallback(() => {
    const now = performance.now();
    const elapsed = (now - startTimeRef.current) / 1000;
    const remaining = Math.max(0, timeLeftAtStartRef.current - elapsed);

    if (remaining <= 0) {
      advancePhase();
    } else {
      setState((prev) => ({ ...prev, timeLeft: remaining }));
    }

    if (stateRef.current.running && !stateRef.current.finished) {
      rafRef.current = requestAnimationFrame(tick);
    }
  }, [advancePhase]);

  const configure = useCallback(
    (workSeconds: number, restSeconds: number, rounds: number) => {
      cancelAnimationFrame(rafRef.current);
      setState({
        phase: "work",
        currentRound: 1,
        totalRounds: rounds,
        timeLeft: workSeconds,
        running: false,
        finished: false,
        workSeconds,
        restSeconds,
      });
    },
    []
  );

  const start = useCallback(() => {
    if (stateRef.current.finished) return;
    startTimeRef.current = performance.now();
    timeLeftAtStartRef.current = stateRef.current.timeLeft;
    setState((prev) => ({ ...prev, running: true }));
    rafRef.current = requestAnimationFrame(tick);
  }, [tick]);

  const pause = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    setState((prev) => ({ ...prev, running: false }));
  }, []);

  const toggle = useCallback(() => {
    if (stateRef.current.running) {
      pause();
    } else {
      start();
    }
  }, [start, pause]);

  const reset = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    const s = stateRef.current;
    setState({
      phase: "work",
      currentRound: 1,
      totalRounds: s.totalRounds,
      timeLeft: s.workSeconds,
      running: false,
      finished: false,
      workSeconds: s.workSeconds,
      restSeconds: s.restSeconds,
    });
  }, []);

  useEffect(() => {
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return { ...state, configure, start, pause, toggle, reset };
}
