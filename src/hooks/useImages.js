import { useEffect, useState } from 'react';

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load ${src}`));
    img.src = src;
  });
}

// Preloads every src once. Returns { images: Map<src, HTMLImageElement> | null, error }.
export default function useImages(srcs) {
  const [state, setState] = useState({ images: null, error: null });
  const key = srcs.join('|');

  useEffect(() => {
    let cancelled = false;
    const list = key.split('|');
    Promise.all(list.map(loadImage))
      .then((imgs) => {
        if (!cancelled) setState({ images: new Map(list.map((src, i) => [src, imgs[i]])), error: null });
      })
      .catch((error) => {
        if (!cancelled) setState({ images: null, error });
      });
    return () => {
      cancelled = true;
    };
  }, [key]);

  return state;
}
