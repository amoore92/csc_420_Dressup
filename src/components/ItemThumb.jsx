import { useEffect, useRef } from 'react';
import { getThumbSource } from '../render/analyze.js';
import { tintLayer } from '../render/compose.js';

// Cropped item preview, tinted with the layer's current color when given.
// (The reducer only replaces a color object when that color changes.)
export default function ItemThumb({ img, color }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !img) return;
    const source = getThumbSource(img);
    if (color) {
      tintLayer(source, color, canvas);
    } else {
      canvas.width = source.width;
      canvas.height = source.height;
      canvas.getContext('2d').drawImage(source, 0, 0);
    }
  }, [img, color]);

  return <canvas ref={ref} className="thumb-canvas" />;
}
