import { useMemo } from "react";

export function usePixelSnap(
  x: number,
  y: number,
  isCrispFrame: boolean
) {
  return useMemo(() => {
    if (!isCrispFrame) {
      return { x, y };
    }

    // Snap only during the crisp repaint frame
    return {
      x: Math.round(x),
      y: Math.round(y),
    };
  }, [x, y, isCrispFrame]);
}