import { colorToCss } from '../render/compose.js';
import { playSfx } from '../audio/sound.js';

const SLIDER_KEYS = new Set(['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End']);

// One highlight sound per grab (not per value change while dragging).
const onSliderPointerDown = () => playSfx('highlight');
const onSliderKeyDown = (e) => {
  if (!e.repeat && SLIDER_KEYS.has(e.key)) playSfx('highlight');
};

function Slider({ label, value, min, max, track, onChange }) {
  return (
    <label className="slider-row">
      <span className="slider-label">{label}</span>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        style={{ '--track': track }}
        onPointerDown={onSliderPointerDown}
        onKeyDown={onSliderKeyDown}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      <span className="slider-value">{value}</span>
    </label>
  );
}

const HUE_TRACK =
  'linear-gradient(to right, hsl(0 100% 50%), hsl(60 100% 50%), hsl(120 100% 50%), hsl(180 100% 50%), hsl(240 100% 50%), hsl(300 100% 50%), hsl(360 100% 50%))';

export default function ColorSliders({ title, color, onChange }) {
  const { h, s, l } = color;
  return (
    <div className="color-sliders">
      <div className="color-header">
        <span className="color-swatch" style={{ background: colorToCss(color) }} />
        <span className="color-title">{title}</span>
        <button type="button" className="small-button" onClick={() => onChange({ s: 0, l: 50 })}>
          Original
        </button>
      </div>
      <Slider label="Hue" value={h} min={0} max={360} track={HUE_TRACK} onChange={(v) => onChange({ h: v })} />
      <Slider
        label="Sat"
        value={s}
        min={0}
        max={100}
        track={`linear-gradient(to right, hsl(${h} 0% ${l}%), hsl(${h} 100% ${l}%))`}
        onChange={(v) => onChange({ s: v })}
      />
      <Slider
        label="Light"
        value={l}
        min={5}
        max={95}
        track={`linear-gradient(to right, hsl(${h} ${s}% 5%), hsl(${h} ${s}% 50%), hsl(${h} ${s}% 95%))`}
        onChange={(v) => onChange({ l: v })}
      />
    </div>
  );
}
