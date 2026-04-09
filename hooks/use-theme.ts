"use client";

import { useEffect } from "react";

export function useTheme(isDaytime: boolean) {
  useEffect(() => {
    if (isDaytime) {
      document.documentElement.classList.remove("dark");
    } else {
      document.documentElement.classList.add("dark");
    }
  }, [isDaytime]);
}
