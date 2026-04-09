"use client";

import { useCallback } from "react";
import { useSwipeable, SwipeEventData } from "react-swipeable";
import type { Mode } from "@/lib/types";

export function useSwipe(
  activeMode: Mode,
  setActiveMode: (mode: Mode) => void
) {
  const onSwipedLeft = useCallback(() => {
    if (activeMode < 2) setActiveMode((activeMode + 1) as Mode);
  }, [activeMode, setActiveMode]);

  const onSwipedRight = useCallback(() => {
    if (activeMode > 0) setActiveMode((activeMode - 1) as Mode);
  }, [activeMode, setActiveMode]);

  const handlers = useSwipeable({
    onSwipedLeft,
    onSwipedRight,
    trackMouse: false,
    trackTouch: true,
    delta: 50,
    preventScrollOnSwipe: true,
  });

  return handlers;
}
