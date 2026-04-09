"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { useTimer } from "@/hooks/use-timer";
import { useIntervalTimer } from "@/hooks/use-interval-timer";
import { useAudio } from "@/hooks/use-audio";
import { TimerDisplay } from "./timer-display";
import { TimerControls } from "./timer-controls";
import { HIIT_PRESETS, DEFAULT_COUNTDOWN_SECONDS } from "@/lib/constants";
import { formatTime } from "@/lib/time";
import type { TimerType } from "@/lib/types";

interface TimerModeProps {
  active: boolean;
}

export function TimerMode({ active }: TimerModeProps) {
  const [timerType, setTimerType] = useState<TimerType>("interval");
  const audio = useAudio();

  // Count up timer
  const countup = useTimer(active && timerType === "countup");

  // Countdown state
  const [countdownTotal, setCountdownTotal] = useState(DEFAULT_COUNTDOWN_SECONDS);
  const countdown = useTimer(active && timerType === "countdown");
  const countdownRemaining = Math.max(0, countdownTotal - countdown.elapsed);
  const countdownFinishedRef = useRef(false);

  // Check if countdown finished
  useEffect(() => {
    if (timerType === "countdown" && countdownRemaining <= 0 && countdown.running) {
      countdown.pause();
      if (!countdownFinishedRef.current) {
        countdownFinishedRef.current = true;
        audio.play("done");
      }
    }
  }, [timerType, countdownRemaining, countdown, audio]);

  // Reset countdown finished flag
  useEffect(() => {
    countdownFinishedRef.current = false;
  }, [countdownTotal]);

  // Interval timer
  const interval = useIntervalTimer({
    onPhaseChange: (phase) => {
      audio.play(phase === "work" ? "tick" : "complete");
    },
    onFinished: () => {
      audio.play("done");
    },
  });

  const [selectedPreset, setSelectedPreset] = useState(0);

  const selectPreset = useCallback(
    (index: number) => {
      setSelectedPreset(index);
      const preset = HIIT_PRESETS[index];
      interval.configure(preset.workSeconds, preset.restSeconds, preset.rounds);
    },
    [interval]
  );

  // Initialize with first preset
  useEffect(() => {
    selectPreset(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getToggle = () => {
    switch (timerType) {
      case "countup":
        return countup.toggle;
      case "countdown":
        return () => {
          if (countdownRemaining <= 0) {
            countdown.reset();
            countdownFinishedRef.current = false;
          }
          countdown.toggle();
        };
      case "interval":
        return interval.toggle;
    }
  };

  const getReset = () => {
    switch (timerType) {
      case "countup":
        return countup.reset;
      case "countdown":
        return () => {
          countdown.reset();
          countdownFinishedRef.current = false;
        };
      case "interval":
        return interval.reset;
    }
  };

  const getRunning = () => {
    switch (timerType) {
      case "countup":
        return countup.running;
      case "countdown":
        return countdown.running;
      case "interval":
        return interval.running;
    }
  };

  // Countdown duration selector
  const countdownOptions = [60, 180, 300, 600];

  return (
    <div className="w-screen h-full flex flex-col items-center justify-center gap-5 px-8 pb-16">
      {/* Timer type selector */}
      <div className="flex gap-6">
        {(["countup", "countdown", "interval"] as TimerType[]).map((type) => (
          <button
            key={type}
            onClick={() => setTimerType(type)}
            className="uppercase tracking-widest transition-opacity"
            style={{
              fontSize: 11,
              fontWeight: timerType === type ? 600 : 400,
              color: timerType === type ? "var(--fg)" : "var(--muted)",
              opacity: timerType === type ? 1 : 0.5,
            }}
          >
            {type === "countup" ? "Up" : type === "countdown" ? "Down" : "Interval"}
          </button>
        ))}
      </div>

      {/* Timer display */}
      {timerType === "countup" && (
        <TimerDisplay seconds={countup.elapsed} />
      )}

      {timerType === "countdown" && (
        <>
          {!countdown.running && countdown.elapsed === 0 && (
            <div className="flex gap-3 mb-2">
              {countdownOptions.map((secs) => (
                <button
                  key={secs}
                  onClick={() => setCountdownTotal(secs)}
                  className="px-3 py-1.5 rounded-full text-xs transition-all"
                  style={{
                    border: "1px solid",
                    borderColor:
                      countdownTotal === secs ? "var(--fg)" : "var(--muted)",
                    color:
                      countdownTotal === secs ? "var(--fg)" : "var(--muted)",
                    opacity: countdownTotal === secs ? 1 : 0.4,
                    fontSize: 11,
                    fontWeight: 500,
                  }}
                >
                  {formatTime(secs)}
                </button>
              ))}
            </div>
          )}
          <TimerDisplay seconds={countdownRemaining} />
        </>
      )}

      {timerType === "interval" && (
        <>
          {/* Preset pills */}
          {!interval.running && !interval.finished && interval.currentRound === 1 && (
            <div className="flex gap-3 mb-2">
              {HIIT_PRESETS.map((preset, i) => (
                <button
                  key={preset.label}
                  onClick={() => selectPreset(i)}
                  className="px-3 py-1.5 rounded-full text-xs transition-all"
                  style={{
                    border: "1px solid",
                    borderColor:
                      selectedPreset === i ? "var(--fg)" : "var(--muted)",
                    color:
                      selectedPreset === i ? "var(--fg)" : "var(--muted)",
                    opacity: selectedPreset === i ? 1 : 0.4,
                    fontSize: 11,
                    fontWeight: 500,
                  }}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          )}

          <TimerDisplay
            seconds={interval.timeLeft}
            label={
              interval.finished
                ? "Done"
                : interval.phase === "work"
                ? "Work"
                : "Rest"
            }
            sublabel={
              interval.finished
                ? undefined
                : `Round ${interval.currentRound} / ${interval.totalRounds}`
            }
          />
        </>
      )}

      {/* Controls */}
      <TimerControls
        running={getRunning()}
        onToggle={getToggle()}
        onReset={getReset()}
        audioEnabled={audio.enabled}
        onAudioToggle={audio.toggle}
      />
    </div>
  );
}
