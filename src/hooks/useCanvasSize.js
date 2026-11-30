import { useEffect, useState } from 'react';

// Tracks a canvas's CSS size and returns its device-pixel size.
export default function useCanvasSize(ref) {
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const dpr = window.devicePixelRatio || 1;
      const { width, height } = entry.contentRect;
      setSize({ width: Math.round(width * dpr), height: Math.round(height * dpr) });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);

  return size;
}
