// One-time per-image analysis (opaque bounding box, dominant color) used for
// thumbnails and skin swatches. Results are cached per image element.
const infoCache = new WeakMap();
const thumbCache = new WeakMap();

export function getImageInfo(img) {
  let info = infoCache.get(img);
  if (info) return info;

  const w = img.naturalWidth;
  const h = img.naturalHeight;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0);
  const data = ctx.getImageData(0, 0, w, h).data;

  let minX = w, minY = h, maxX = -1, maxY = -1;
  const buckets = new Map();
  for (let y = 0; y < h; y += 2) {
    for (let x = 0; x < w; x += 2) {
      const i = (y * w + x) * 4;
      const a = data[i + 3];
      if (a < 16) continue;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;

      // Dominant color: ignore near-neutral pixels (black linework, white eye
      // highlights) so even very dark or very light skin reads correctly.
      const r = data[i], g = data[i + 1], b = data[i + 2];
      const chroma = Math.max(r, g, b) - Math.min(r, g, b);
      if (a < 230 || chroma < 10) continue;
      const k = ((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4);
      const bk = buckets.get(k) || { n: 0, r: 0, g: 0, b: 0 };
      bk.n++; bk.r += r; bk.g += g; bk.b += b;
      buckets.set(k, bk);
    }
  }

  let best = null;
  for (const bk of buckets.values()) if (!best || bk.n > best.n) best = bk;
  const dominant = best
    ? `rgb(${Math.round(best.r / best.n)}, ${Math.round(best.g / best.n)}, ${Math.round(best.b / best.n)})`
    : '#888';

  const bounds = maxX < 0
    ? { x: 0, y: 0, w, h }
    : { x: minX, y: minY, w: maxX - minX + 2, h: maxY - minY + 2 };

  info = { bounds, dominant };
  infoCache.set(img, info);
  return info;
}

// Square, padded crop of the image's opaque area, for item thumbnails.
export function getThumbSource(img, size = 192) {
  let canvas = thumbCache.get(img);
  if (canvas) return canvas;

  const { bounds } = getImageInfo(img);
  const pad = 0.08 * size;
  const scale = Math.min((size - pad * 2) / bounds.w, (size - pad * 2) / bounds.h);
  const dw = bounds.w * scale;
  const dh = bounds.h * scale;

  canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, bounds.x, bounds.y, bounds.w, bounds.h, (size - dw) / 2, (size - dh) / 2, dw, dh);
  thumbCache.set(img, canvas);
  return canvas;
}
