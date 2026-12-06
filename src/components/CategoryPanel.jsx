import { useMemo, useState } from 'react';
import { getImageInfo } from '../render/analyze.js';
import { playSfx } from '../audio/sound.js';
import ColorSliders from './ColorSliders.jsx';
import ItemThumb from './ItemThumb.jsx';
import { BackIcon } from './Icons.jsx';

export default function CategoryPanel({ categoryKey, category, character, dispatch, images, onBack }) {
  let content;
  if (categoryKey === 'body') {
    content = <SkinPicker category={category} character={character} dispatch={dispatch} images={images} />;
  } else if (category.toggles) {
    content = <ExtrasPicker category={category} character={character} dispatch={dispatch} images={images} />;
  } else {
    content = <ItemPicker category={category} character={character} dispatch={dispatch} images={images} />;
  }

  return (
    <div className="category-panel">
      <header className="panel-header">
        <button type="button" className="back-button" onClick={onBack}>
          <BackIcon />
          Back
        </button>
        <h2 className="panel-title">{category.label}</h2>
      </header>
      <div className="panel-body">{content}</div>
    </div>
  );
}

function SkinPicker({ category, character, dispatch, images }) {
  const swatches = useMemo(
    () => category.items.map((item) => ({ ...item, color: getImageInfo(images.get(item.src)).dominant })),
    [category, images],
  );

  return (
    <>
      <h3 className="section-title">Skin tone</h3>
      <div className="swatch-grid">
        {swatches.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`skin-swatch ${character.skin === item.id ? 'selected' : ''}`}
            style={{ background: item.color }}
            onClick={() => {
              playSfx('clickIn');
              dispatch({ type: 'setSkin', skin: item.id });
            }}
            title={item.label}
            aria-label={item.label}
            aria-pressed={character.skin === item.id}
          />
        ))}
      </div>
    </>
  );
}

function ItemPicker({ category, character, dispatch, images }) {
  const { slot } = category;
  const equipped = character.equipped[slot];
  const color = character.colors[slot];
  // Click in when putting something on, click out when taking it off (None).
  const equip = (itemId) => {
    playSfx(itemId == null ? 'clickOut' : 'clickIn');
    dispatch({ type: 'equip', slot, itemId });
  };

  return (
    <>
      <div className="item-grid">
        {category.allowNone && (
          <button
            type="button"
            className={`item-tile ${equipped == null ? 'selected' : ''}`}
            onClick={() => equip(null)}
            aria-pressed={equipped == null}
          >
            <span className="none-icon" aria-hidden="true" />
            <span className="item-label">None</span>
          </button>
        )}
        {category.items.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`item-tile ${equipped === item.id ? 'selected' : ''}`}
            onClick={() => equip(item.id)}
            aria-pressed={equipped === item.id}
          >
            <ItemThumb img={images.get(item.src)} color={category.tintable ? color : null} />
            <span className="item-label">{item.label}</span>
          </button>
        ))}
      </div>
      {category.tintable && equipped != null && (
        <ColorSliders
          title={`${category.label} color`}
          color={color}
          onChange={(c) => dispatch({ type: 'setColor', layer: slot, color: c })}
        />
      )}
    </>
  );
}

function ExtrasPicker({ category, character, dispatch, images }) {
  const [selected, setSelected] = useState(category.items[0].id);
  const selectedItem = category.items.find((i) => i.id === selected);

  return (
    <>
      <div className="toggle-list">
        {category.items.map((item) => {
          const on = character.toggles[item.id];
          return (
            <div
              key={item.id}
              className={`toggle-row ${selected === item.id ? 'selected' : ''}`}
              onClick={() => setSelected(item.id)}
            >
              <ItemThumb img={images.get(item.src)} color={character.colors[item.id]} />
              <span className="toggle-name">{item.label}</span>
              {/* Always-on layers (eyes) only get color controls, no switch. */}
              {!item.alwaysOn && (
                <button
                  type="button"
                  role="switch"
                  aria-checked={on}
                  aria-label={`${item.label} ${on ? 'on' : 'off'}`}
                  className={`switch ${on ? 'on' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelected(item.id);
                    playSfx(on ? 'clickOut' : 'clickIn');
                    dispatch({ type: 'setToggle', id: item.id, on: !on });
                  }}
                >
                  <span className="switch-knob" />
                </button>
              )}
            </div>
          );
        })}
      </div>
      <ColorSliders
        title={`${selectedItem.label} color`}
        color={character.colors[selected]}
        onChange={(c) => dispatch({ type: 'setColor', layer: selected, color: c })}
      />
    </>
  );
}
