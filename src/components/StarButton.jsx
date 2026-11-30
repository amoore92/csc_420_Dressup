import { useId } from 'react';

const CX = 100;
const CY = 108;

function starPoints(outer, inner) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    pts.push(`${(CX + r * Math.cos(a)).toFixed(1)},${(CY + r * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(' ');
}

const STAR = starPoints(84, 44);

// Deterministic "glitter" dots, generated once.
const GLITTER = (() => {
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const shades = ['#4fd0e0', '#2a9fb5', '#6fe0ea', '#3cbccd', '#259aae', '#8ae8f0'];
  return Array.from({ length: 140 }, () => ({
    x: rand() * 200,
    y: rand() * 200,
    r: 1.5 + rand() * 4.5,
    fill: shades[Math.floor(rand() * shades.length)],
    o: 0.35 + rand() * 0.5,
  }));
})();

export default function StarButton({ label, onClick, className = '' }) {
  const clipId = `star-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  const svg = (
    <svg viewBox="0 0 200 200" className="star-svg" aria-hidden="true">
      <defs>
        <clipPath id={clipId}>
          <polygon points={STAR} />
        </clipPath>
      </defs>
      {/* thick round-joined stroke = rounded purple outline */}
      <polygon points={STAR} fill="#5b3a8c" stroke="#5b3a8c" strokeWidth="26" strokeLinejoin="round" />
      <polygon points={STAR} fill="#36b3c7" stroke="#36b3c7" strokeWidth="8" strokeLinejoin="round" />
      <g clipPath={`url(#${clipId})`}>
        {GLITTER.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={d.fill} opacity={d.o} />
        ))}
      </g>
      {label && (
        <text
          x={CX}
          y={CY + 11}
          textAnchor="middle"
          className="star-label"
          {...(label.length > 5 ? { textLength: 116, lengthAdjust: 'spacingAndGlyphs' } : {})}
        >
          {label}
        </text>
      )}
    </svg>
  );

  if (!onClick) return <div className={`star ${className}`}>{svg}</div>;
  return (
    <button type="button" className={`star star-button ${className}`} onClick={onClick} aria-label={label}>
      {svg}
    </button>
  );
}
