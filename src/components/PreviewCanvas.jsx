import { useEffect, useRef } from 'react';
import { CANVAS_W, CANVAS_H } from '../data/items.js';
import { composeCharacter } from '../render/compose.js';
import useCanvasSize from '../hooks/useCanvasSize.js';

// Shows the character scaled to fit, using the same composeCharacter as the PNG export.
export default function PreviewCanvas({ character, images }) {
  const ref = useRef(null);
  const { width, height } = useCanvasSize(ref);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !images || !width || !height) return;
    const frame = requestAnimationFrame(() => {
      const w = Math.min(width, CANVAS_W);
      const h = Math.round((w * CANVAS_H) / CANVAS_W);
      if (canvas.width !== w) canvas.width = w;
      if (canvas.height !== h) canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.imageSmoothingQuality = 'high';
      ctx.setTransform(w / CANVAS_W, 0, 0, h / CANVAS_H, 0, 0);
      composeCharacter(ctx, character, images);
    });
    return () => cancelAnimationFrame(frame);
  }, [character, images, width, height]);

  return <canvas ref={ref} className="preview-canvas" role="img" aria-label="Character preview" />;
}
