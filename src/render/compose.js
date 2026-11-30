import { CANVAS_W, CANVAS_H, resolveLayers } from '../data/items.js';
import { drawRoom } from './room.js';

export const colorToCss = ({ h, s, l }) => `hsl(${h} ${s}% ${l}%)`;
const colorKey = ({ h, s, l }) => `${h},${s},${l}`;

/**
 * Recolors grey art. `source` is an image/canvas; the result is drawn into `out`
 * (a canvas, created if omitted) at the source's size.
 *
 * 1. draw the grey art
 * 2. lightness: 'soft-light' with a grey of lightness l (50% = no change; pure black
 *    and pure white are unaffected, so linework and highlights survive)
 * 3. 'color' fill: takes hue + saturation from the fill, luminosity from the art
 * 4. 'destination-in' with the art again to clip back to its alpha
 */
export function tintLayer(source, color, out = document.createElement('canvas')) {
  const w = source.naturalWidth || source.width;
  const h = source.naturalHeight || source.height;
  if (out.width !== w) out.width = w;
  if (out.height !== h) out.height = h;

  const ctx = out.getContext('2d');
  ctx.globalCompositeOperation = 'source-over';
  ctx.clearRect(0, 0, w, h);
  ctx.drawImage(source, 0, 0);

  if (color.l !== 50) {
    ctx.globalCompositeOperation = 'soft-light';
    ctx.fillStyle = `hsl(0 0% ${color.l}%)`;
    ctx.fillRect(0, 0, w, h);
  }

  ctx.globalCompositeOperation = 'color';
  ctx.fillStyle = colorToCss(color);
  ctx.fillRect(0, 0, w, h);

  ctx.globalCompositeOperation = 'destination-in';
  ctx.drawImage(source, 0, 0);

  ctx.globalCompositeOperation = 'source-over';
  return out;
}

// One cached full-resolution tinted canvas per layer id. A layer is only
// re-tinted when its image or color changes.
const tintCache = new Map();

function getTintedLayer(layerId, img, color) {
  const key = `${img.src}|${colorKey(color)}`;
  let entry = tintCache.get(layerId);
  if (!entry) {
    entry = { key: null, canvas: document.createElement('canvas') };
    tintCache.set(layerId, entry);
  }
  if (entry.key !== key) {
    tintLayer(img, color, entry.canvas);
    entry.key = key;
  }
  return entry.canvas;
}

/**
 * Draws the character in 1440x2560 coordinates. The caller sets any scale
 * transform on ctx, so the preview and the saved PNG share this function.
 */
export function composeCharacter(ctx, state, images) {
  for (const layer of resolveLayers(state)) {
    const img = images.get(layer.src);
    if (!img) continue;
    const source = layer.color ? getTintedLayer(layer.id, img, layer.color) : img;
    ctx.drawImage(source, 0, 0, CANVAS_W, CANVAS_H);
  }
}

// Full-resolution render, optionally over the changing-room background.
export function renderFullSize(state, images, { background = false } = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = CANVAS_W;
  canvas.height = CANVAS_H;
  const ctx = canvas.getContext('2d');
  if (background) drawRoom(ctx, CANVAS_W, CANVAS_H);
  composeCharacter(ctx, state, images);
  return canvas;
}

export function saveCharacterPNG(state, images, options) {
  const canvas = renderFullSize(state, images, options);
  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'my-character.png';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }, 'image/png');
}
