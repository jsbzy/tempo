import { HIITPreset, FastingPreset, Settings } from "./types";

export const HIIT_PRESETS: HIITPreset[] = [
  { label: "30/15", workSeconds: 30, restSeconds: 15, rounds: 8 },
  { label: "40/20", workSeconds: 40, restSeconds: 20, rounds: 6 },
  { label: "45/15", workSeconds: 45, restSeconds: 15, rounds: 6 },
];

export const DEFAULT_COUNTDOWN_SECONDS = 300; // 5 minutes
export const DEFAULT_ROUNDS = 8;

export const STORAGE_KEYS = {
  location: "tempo:location",
  fastingCurrent: "tempo:fasting:current",
  fastingHistory: "tempo:fasting:history",
  timerPreset: "tempo:timer:lastPreset",
  settings: "tempo:settings",
} as const;

export const DEFAULT_SETTINGS: Settings = {
  audioEnabled: true,
  lastMode: 0,
};

export const MAX_FASTING_HISTORY = 10;

export const FASTING_PRESETS: FastingPreset[] = [
  { label: "16:8", fastHours: 16, eatHours: 8 },
  { label: "18:6", fastHours: 18, eatHours: 6 },
  { label: "20:4", fastHours: 20, eatHours: 4 },
];
