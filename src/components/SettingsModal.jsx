import { useEffect, useState } from 'react';
import creditsText from '../assets/Sounds and Music/credits.txt?raw';
import { playSfx } from '../audio/sound.js';

const CREDIT_LINES = creditsText
  .split(/\r?\n/)
  .map((line) => line.trim())
  .filter(Boolean);

export default function SettingsModal({ musicMuted, onToggleMusic, onClose, onMainMenu }) {
  const [view, setView] = useState('settings'); // 'settings' | 'credits'

  const openCredits = () => {
    playSfx('menuOpen');
    setView('credits');
  };
  const closeCredits = () => {
    playSfx('menuClose');
    setView('settings');
  };

  // Escape backs out one level: credits -> settings -> game.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      if (view === 'credits') {
        playSfx('menuClose');
        setView('settings');
      } else {
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [view, onClose]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-title"
        onClick={(e) => e.stopPropagation()}
      >
        {view === 'credits' ? (
          <CreditsView onClose={closeCredits} />
        ) : (
          <SettingsMenu
            musicMuted={musicMuted}
            onToggleMusic={onToggleMusic}
            onCredits={openCredits}
            onClose={onClose}
            onMainMenu={onMainMenu}
          />
        )}
      </div>
    </div>
  );
}

function SettingsMenu({ musicMuted, onToggleMusic, onCredits, onClose, onMainMenu }) {
  return (
    <>
      <h2 id="settings-title">Settings</h2>
      <button className="big-button" onClick={onClose} autoFocus>
        Back to game
      </button>
      <button className="big-button secondary" onClick={onToggleMusic} aria-pressed={musicMuted}>
        {musicMuted ? 'Unmute music' : 'Mute music'}
      </button>
      <button className="big-button secondary" onClick={onCredits}>
        Credits
      </button>
      <button className="big-button secondary" onClick={onMainMenu}>
        Main menu
      </button>
    </>
  );
}

function CreditsView({ onClose }) {
  return (
    <>
      <h2 id="settings-title">Credits</h2>
      <div className="credits">
        {CREDIT_LINES.map((line, i) => (
          <p key={i}>{line}</p>
        ))}
      </div>
      <button className="big-button" onClick={onClose} autoFocus>
        Close
      </button>
    </>
  );
}
