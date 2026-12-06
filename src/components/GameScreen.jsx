import { useState } from 'react';
import { CATEGORIES } from '../data/items.js';
import { saveCharacterPNG } from '../render/compose.js';
import { playSfx } from '../audio/sound.js';
import RoomBackground from './RoomBackground.jsx';
import PreviewCanvas from './PreviewCanvas.jsx';
import CategoryGrid from './CategoryGrid.jsx';
import CategoryPanel from './CategoryPanel.jsx';
import { CameraIcon, CogIcon } from './Icons.jsx';

export default function GameScreen({ character, dispatch, images, onOpenSettings }) {
  const [openCategory, setOpenCategory] = useState(null);
  const [includeBackground, setIncludeBackground] = useState(false);
  const [flash, setFlash] = useState(0);

  const save = () => {
    playSfx('confirm');
    saveCharacterPNG(character, images, { background: includeBackground });
    setFlash((n) => n + 1);
  };

  return (
    <div className="game">
      <section className="panel left-panel">
        <RoomBackground />
        <div className="preview-wrap">
          <PreviewCanvas character={character} images={images} />
        </div>
        <div className="camera-box">
          <button type="button" className="icon-button camera-button" onClick={save} title="Save PNG" aria-label="Save PNG">
            <CameraIcon />
          </button>
          <label className="bg-check">
            <input
              type="checkbox"
              checked={includeBackground}
              onChange={(e) => setIncludeBackground(e.target.checked)}
            />
            include background
          </label>
        </div>
        {flash > 0 && <div key={flash} className="camera-flash" aria-hidden="true" />}
      </section>

      <section className="panel right-panel">
        <button type="button" className="icon-button cog-button" onClick={onOpenSettings} title="Settings" aria-label="Settings">
          <CogIcon />
        </button>
        {openCategory ? (
          <CategoryPanel
            categoryKey={openCategory}
            category={CATEGORIES[openCategory]}
            character={character}
            dispatch={dispatch}
            images={images}
            onBack={() => {
              playSfx('clickOut');
              setOpenCategory(null);
            }}
          />
        ) : (
          <CategoryGrid
            onSelect={(key) => {
              playSfx('clickIn');
              setOpenCategory(key);
            }}
          />
        )}
      </section>
    </div>
  );
}
