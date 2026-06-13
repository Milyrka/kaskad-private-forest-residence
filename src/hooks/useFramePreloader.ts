"use client";

import { useEffect, useRef, useState } from "react";

export interface FramePreloaderResult {
  frames: HTMLImageElement[];
  progress: number; // 0–100
  loaded: boolean;
}

const TOTAL_FRAMES = 121;

function padded(n: number) {
  return String(n).padStart(4, "0");
}

export function useFramePreloader(): FramePreloaderResult {
  const [progress, setProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const framesRef = useRef<HTMLImageElement[]>([]);

  useEffect(() => {
    let cancelled = false;
    let completed = 0;
    const images: HTMLImageElement[] = new Array(TOTAL_FRAMES);

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      const idx = i - 1;

      img.onload = () => {
        if (cancelled) return;
        completed++;
        setProgress(Math.round((completed / TOTAL_FRAMES) * 100));
        if (completed === TOTAL_FRAMES) {
          framesRef.current = images;
          setLoaded(true);
        }
      };

      img.onerror = () => {
        if (cancelled) return;
        completed++;
        setProgress(Math.round((completed / TOTAL_FRAMES) * 100));
        if (completed === TOTAL_FRAMES) {
          framesRef.current = images;
          setLoaded(true);
        }
      };

      img.src = `/frames/frame_${padded(i)}.webp`;
      images[idx] = img;
    }

    return () => {
      cancelled = true;
    };
  }, []);

  return { frames: framesRef.current, progress, loaded };
}
