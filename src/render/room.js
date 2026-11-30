// Changing-room backdrop (mauve wall, doorway with purple curtain, dark floor),
// drawn proportionally so it works for the preview panel and the saved PNG.
export function drawRoom(ctx, w, h) {
  ctx.save();
  ctx.globalCompositeOperation = 'source-over';

  // Wall
  ctx.fillStyle = '#796a7b';
  ctx.fillRect(0, 0, w, h);

  // Door frame + opening
  const frameR = 0.67 * w;
  const frameT = 0.05 * h;
  const floorY = 0.927 * h;
  ctx.fillStyle = '#b39a7a';
  ctx.fillRect(0, frameT, frameR, floorY - frameT);

  const openR = 0.635 * w;
  const openT = frameT + 0.024 * h;
  const openB = floorY - 0.022 * h;
  ctx.fillStyle = '#efeff0';
  ctx.fillRect(0, openT, openR, openB - openT);
  ctx.fillStyle = '#d4e2de';
  ctx.fillRect(0, openB - 0.025 * h, openR, 0.025 * h);

  // Curtain
  const rodY = openT + 0.05 * h;
  const rodH = 0.022 * h;
  const curtR = 0.54 * w;
  const curtB = 0.79 * h;
  const scallops = 7;
  const scW = curtR / scallops;
  const scH = 0.018 * h;

  ctx.beginPath();
  ctx.moveTo(0, rodY);
  ctx.lineTo(curtR, rodY);
  ctx.lineTo(curtR, curtB);
  for (let i = scallops; i > 0; i--) {
    const x0 = i * scW;
    ctx.quadraticCurveTo(x0 - scW / 2, curtB + scH * 2, x0 - scW, curtB);
  }
  ctx.closePath();

  // Folds: alternating light/dark vertical bands
  const folds = ctx.createLinearGradient(0, 0, curtR, 0);
  const bands = 9;
  for (let i = 0; i <= bands; i++) {
    folds.addColorStop(i / bands, i % 2 ? '#5d35a0' : '#7246bd');
  }
  ctx.fillStyle = folds;
  ctx.fill();

  // Fine fabric texture
  ctx.save();
  ctx.clip();
  ctx.globalAlpha = 0.08;
  ctx.fillStyle = '#ffffff';
  const step = Math.max(2, w / 220);
  for (let x = 0; x < curtR; x += step * 2) ctx.fillRect(x, rodY, step * 0.5, curtB - rodY + scH * 2);
  ctx.restore();

  // Rod and rings
  const rod = ctx.createLinearGradient(0, rodY, 0, rodY + rodH);
  rod.addColorStop(0, '#b9b9bd');
  rod.addColorStop(1, '#7e7e84');
  ctx.fillStyle = rod;
  ctx.fillRect(0, rodY, openR, rodH);

  const rings = 5;
  const ringW = curtR / (rings * 2);
  for (let i = 0; i < rings; i++) {
    const x = i * ringW * 2 + ringW * 0.5;
    ctx.fillStyle = '#6a3fb0';
    ctx.fillRect(x, rodY, ringW, rodH * 1.1);
    ctx.fillStyle = '#f4f4f6';
    roundRect(ctx, x - ringW * 0.5, rodY + rodH * 0.9, ringW * 0.5, rodH * 0.6, rodH * 0.3);
  }

  // Floor
  ctx.fillStyle = '#4f4957';
  ctx.fillRect(0, floorY, w, h - floorY);
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.fillRect(0, floorY, w, Math.max(2, 0.004 * h));

  ctx.restore();
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
  ctx.fill();
}
