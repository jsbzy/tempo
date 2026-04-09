export type Mode = 0 | 1 | 2;

export type TimerType = "countdown" | "countup" | "interval";

export type IntervalPhase = "work" | "rest";

export interface Location {
  lat: number;
  lng: number;
  city?: string;
  source: "auto" | "manual";
}

export interface FastingSession {
  id: string;
  startedAt: string;
  endedAt: string;
  durationMs: number;
}

export interface FastingState {
  startedAt: string;
  active: boolean;
  targetHours?: number; // null = freestyle (count up), number = countdown to target
}

export interface FastingPreset {
  label: string;
  fastHours: number;
  eatHours: number;
}

export interface TimerPreset {
  type: TimerType;
  countdownSeconds?: number;
  workSeconds?: number;
  restSeconds?: number;
  rounds?: number;
}

export interface HIITPreset {
  label: string;
  workSeconds: number;
  restSeconds: number;
  rounds: number;
}

export interface Settings {
  audioEnabled: boolean;
  lastMode: Mode;
}
