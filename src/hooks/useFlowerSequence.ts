import { useEffect, useRef, useState } from 'react';

export const TOTAL_FLOWER_FRAMES = 30;

export function getFlowerFramePath(index: number): string {
  const frameNumber = String(index + 1).padStart(2, '0');
  return `/images/flowers/frame_${frameNumber}.webp`;
}

export function useFlowerSequence() {
  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    Array.from({ length: TOTAL_FLOWER_FRAMES }, () => null),
  );
  const [loadedCount, setLoadedCount] = useState(0);
  const [firstFrameReady, setFirstFrameReady] = useState(false);
  const [allReady, setAllReady] = useState(false);

  useEffect(() => {
    let active = true;
    let completed = 0;

    const handleFrameSettled = () => {
      if (!active) return;
      completed += 1;
      setLoadedCount(completed);
      if (completed >= TOTAL_FLOWER_FRAMES) {
        setAllReady(true);
      }
    };

    for (let i = 0; i < TOTAL_FLOWER_FRAMES; i += 1) {
      const img = new Image();
      img.decoding = 'async';
      img.src = getFlowerFramePath(i);

      img.onload = () => {
        if (!active) return;
        imagesRef.current[i] = img;
        if (i === 0) {
          setFirstFrameReady(true);
        }
        handleFrameSettled();
      };

      img.onerror = () => {
        if (!active) return;
        handleFrameSettled();
      };
    }

    return () => {
      active = false;
    };
  }, []);

  const progress = Math.round((loadedCount / TOTAL_FLOWER_FRAMES) * 100);

  return {
    imagesRef,
    loadedCount,
    totalFrames: TOTAL_FLOWER_FRAMES,
    progress,
    firstFrameReady,
    allReady,
  };
}
