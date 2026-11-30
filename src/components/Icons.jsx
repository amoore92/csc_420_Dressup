export function CameraIcon() {
  return (
    <svg viewBox="0 0 120 100" aria-hidden="true">
      <rect x="35" y="6" width="44" height="22" rx="2" fill="#36b3c7" stroke="#5b3a8c" strokeWidth="4" />
      <rect x="4" y="22" width="112" height="72" rx="3" fill="#36b3c7" stroke="#5b3a8c" strokeWidth="4" />
      <circle cx="52" cy="60" r="21" fill="#5b3a8c" />
      <rect x="84" y="34" width="22" height="10" fill="#5b3a8c" />
    </svg>
  );
}

export function CogIcon() {
  const teeth = Array.from({ length: 8 }, (_, i) => i * 45);
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <g fill="#36b3c7" stroke="#5b3a8c" strokeWidth="2">
        {teeth.map((deg) => (
          <rect key={deg} x="40" y="2" width="20" height="22" rx="3" transform={`rotate(${deg} 50 50)`} />
        ))}
      </g>
      <circle cx="50" cy="50" r="36" fill="#36b3c7" />
      <circle cx="50" cy="50" r="20" fill="#3a3140" />
    </svg>
  );
}

export function BackIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M15 4 7 12l8 8" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
