"use client";

import { useMemo } from "react";
import SunCalc from "suncalc";

interface SunData {
  sunrise: Date;
  sunset: Date;
  isDaytime: boolean;
  dayProgress: number; // 0-1 from sunrise to sunset
}

export function useSun(lat: number, lng: number, now: Date): SunData {
  return useMemo(() => {
    const times = SunCalc.getTimes(now, lat, lng);
    const sunrise = times.sunrise;
    const sunset = times.sunset;

    const nowMs = now.getTime();
    const isDaytime = nowMs >= sunrise.getTime() && nowMs <= sunset.getTime();

    let dayProgress = 0;
    if (isDaytime) {
      dayProgress =
        (nowMs - sunrise.getTime()) / (sunset.getTime() - sunrise.getTime());
    } else if (nowMs > sunset.getTime()) {
      dayProgress = 1;
    }

    return { sunrise, sunset, isDaytime, dayProgress };
  }, [lat, lng, now.getMinutes()]); // Recalc every minute, not every second
}
