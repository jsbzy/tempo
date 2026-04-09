"use client";

import { formatSunTime } from "@/lib/time";

interface SunTimesProps {
  sunrise: Date;
  sunset: Date;
  visible: boolean;
}

export function SunTimes({ sunrise, sunset, visible }: SunTimesProps) {
  return (
    <div
      className="flex gap-6 justify-center transition-opacity duration-300"
      style={{ opacity: visible ? 1 : 0 }}
    >
      <span
        className="text-xs font-medium tracking-widest uppercase"
        style={{ color: "var(--muted)", fontSize: 11 }}
      >
        {formatSunTime(sunrise)}
      </span>
      <span
        className="text-xs"
        style={{ color: "var(--muted)", opacity: 0.3, fontSize: 11 }}
      >
        /
      </span>
      <span
        className="text-xs font-medium tracking-widest uppercase"
        style={{ color: "var(--muted)", fontSize: 11 }}
      >
        {formatSunTime(sunset)}
      </span>
    </div>
  );
}
