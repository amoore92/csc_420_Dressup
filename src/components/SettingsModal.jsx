import { useEffect } from 'react';

export default function SettingsModal({ onClose, onMainMenu }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-title"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="settings-title">Settings</h2>
        <button className="big-button" onClick={onClose} autoFocus>
          Back to game
        </button>
        <button className="big-button secondary" onClick={onMainMenu}>
          Main menu
        </button>
      </div>
    </div>
  );
}
