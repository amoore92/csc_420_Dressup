import { useEffect, useReducer, useState } from 'react';
import { ALL_SRCS } from './data/items.js';
import { characterReducer, initialCharacter } from './data/characterReducer.js';
import useImages from './hooks/useImages.js';
import { installMusicAutostart, isMusicMuted, playSfx, setMusicMuted } from './audio/sound.js';
import MainMenu from './components/MainMenu.jsx';
import GameScreen from './components/GameScreen.jsx';
import SettingsModal from './components/SettingsModal.jsx';

export default function App() {
  const [screen, setScreen] = useState('menu'); // 'menu' | 'game'
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [musicMuted, setMusicMutedState] = useState(isMusicMuted);
  // Lives here (not in GameScreen) so the character survives a trip to the menu.
  const [character, dispatch] = useReducer(characterReducer, initialCharacter);
  const { images, error } = useImages(ALL_SRCS);

  // Background music for every screen.
  useEffect(() => installMusicAutostart(), []);

  const openSettings = () => {
    playSfx('menuOpen');
    setSettingsOpen(true);
  };
  const closeSettings = () => {
    playSfx('menuClose');
    setSettingsOpen(false);
  };
  const toggleMusic = () => {
    setMusicMuted(!musicMuted);
    setMusicMutedState(!musicMuted);
  };

  return (
    <div className="viewport">
      <div className="stage">
        {screen === 'menu' ? (
          <MainMenu
            ready={!!images}
            error={error}
            onStart={() => {
              playSfx('success');
              setScreen('game');
            }}
          />
        ) : (
          <GameScreen character={character} dispatch={dispatch} images={images} onOpenSettings={openSettings} />
        )}
        {settingsOpen && (
          <SettingsModal
            musicMuted={musicMuted}
            onToggleMusic={toggleMusic}
            onClose={closeSettings}
            onMainMenu={() => {
              closeSettings();
              setScreen('menu');
            }}
          />
        )}
      </div>
    </div>
  );
}
