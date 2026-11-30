import { useReducer, useState } from 'react';
import { ALL_SRCS } from './data/items.js';
import { characterReducer, initialCharacter } from './data/characterReducer.js';
import useImages from './hooks/useImages.js';
import MainMenu from './components/MainMenu.jsx';
import GameScreen from './components/GameScreen.jsx';
import SettingsModal from './components/SettingsModal.jsx';

export default function App() {
  const [screen, setScreen] = useState('menu'); // 'menu' | 'game'
  const [settingsOpen, setSettingsOpen] = useState(false);
  // Lives here (not in GameScreen) so the character survives a trip to the menu.
  const [character, dispatch] = useReducer(characterReducer, initialCharacter);
  const { images, error } = useImages(ALL_SRCS);

  return (
    <div className="viewport">
      <div className="stage">
        {screen === 'menu' ? (
          <MainMenu ready={!!images} error={error} onStart={() => setScreen('game')} />
        ) : (
          <GameScreen
            character={character}
            dispatch={dispatch}
            images={images}
            onOpenSettings={() => setSettingsOpen(true)}
          />
        )}
        {settingsOpen && (
          <SettingsModal
            onClose={() => setSettingsOpen(false)}
            onMainMenu={() => {
              setSettingsOpen(false);
              setScreen('menu');
            }}
          />
        )}
      </div>
    </div>
  );
}
