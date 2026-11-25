import './App.css';

const HeadphonesIcon = () => (
  <svg viewBox="0 0 56 62" aria-hidden="true">
    <path
      d="M2 52V28C2 13 13 2 28 2s26 11 26 26v24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    />
    <rect x="6" y="28" width="14" height="32" rx="7" fill="currentColor" />
    <rect x="36" y="28" width="14" height="32" rx="7" fill="currentColor" />
  </svg>
);

const GearIcon = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <g fill="currentColor">
      <circle cx="32" cy="32" r="19" />
      {[0, 45, 90, 135].map((deg) => (
        <rect
          key={deg}
          x="26"
          y="2"
          width="12"
          height="60"
          rx="2"
          transform={`rotate(${deg} 32 32)`}
        />
      ))}
    </g>
    <circle cx="32" cy="32" r="9" className="cutout" />
  </svg>
);

const FolderIcon = () => (
  <svg viewBox="0 0 68 60" aria-hidden="true">
    <path
      d="M0 6a6 6 0 0 1 6-6h14l8 10h34a6 6 0 0 1 6 6v38a6 6 0 0 1-6 6H6a6 6 0 0 1-6-6z"
      fill="currentColor"
    />
  </svg>
);

const PlayIcon = () => (
  <svg viewBox="0 0 100 100" aria-hidden="true">
    <circle cx="50" cy="50" r="50" fill="currentColor" />
    <path d="M36 24l42 26-42 26z" className="cutout" />
  </svg>
);

const HelpIcon = () => (
  <svg viewBox="0 0 72 72" aria-hidden="true">
    <circle cx="36" cy="36" r="31" fill="none" stroke="currentColor" strokeWidth="9" />
    <path
      d="M27 29c0-5 4-9 9-9s9 4 9 9c0 5-4 6-7 9-1.5 1.5-2 3-2 5"
      fill="none"
      stroke="currentColor"
      strokeWidth="7"
      strokeLinecap="round"
    />
    <circle cx="36" cy="53" r="4.5" fill="currentColor" />
  </svg>
);

function App() {
  return (
    <div className="App">
      <main className="screen">
        <h1 className="title">POPSTAR DRESSUP</h1>

        <div className="top-right">
          <button className="icon-btn" aria-label="Audio">
            <HeadphonesIcon />
          </button>
          <button className="icon-btn" aria-label="Settings">
            <GearIcon />
          </button>
        </div>

        <button className="icon-btn folder" aria-label="Load game">
          <FolderIcon />
        </button>

        <button className="icon-btn play" aria-label="Play">
          <PlayIcon />
        </button>

        <button className="icon-btn help" aria-label="Help">
          <HelpIcon />
        </button>
      </main>
    </div>
  );
}

export default App;
