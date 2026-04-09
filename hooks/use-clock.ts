"use client";

import { useState, useEffect } from "react";

export function useClock(active: boolean = true) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, [active]);

  return now;
}
