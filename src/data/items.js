// All art is 1440x2560 and pre-aligned, so every layer is drawn at (0,0) full size.
import extraWhite from '../assets/Extra_white.png';
import white from '../assets/White.png';
import tan from '../assets/Tan.png';
import extraTan from '../assets/Extra_tan.png';
import dark from '../assets/Dark.png';
import extraDark from '../assets/Extra_dark.png';
import eyes from '../assets/Eyes.png';
import eyeshadow from '../assets/Eyeshadow.png';
import blush from '../assets/Blush.png';
import lipstick from '../assets/Lipstick.png';
import shoes from '../assets/Shoes__l.png';
import pants from '../assets/Pants_l.png';
import shirt from '../assets/Shirts_.png';
import afro from '../assets/Afro_.png';

export const CANVAS_W = 1440;
export const CANVAS_H = 2560;

// To add an item, import its PNG and add an entry to the matching `items` array.
//   body:   skin bases, drawn as-is (not tinted)
//   slot:   which key of state.equipped the category writes to
//   extras: independent on/off layers, each with its own color
//           (alwaysOn: drawn every time, color-only, no switch)
export const CATEGORIES = {
  body: {
    label: 'Body',
    tintable: false,
    allowNone: false,
    items: [
      { id: 'extraWhite', label: 'Extra white', src: extraWhite },
      { id: 'white', label: 'White', src: white },
      { id: 'tan', label: 'Tan', src: tan },
      { id: 'extraTan', label: 'Extra tan', src: extraTan },
      { id: 'dark', label: 'Dark', src: dark },
      { id: 'extraDark', label: 'Extra dark', src: extraDark },
    ],
  },
  hair: {
    label: 'Hair',
    slot: 'hair',
    tintable: true,
    allowNone: true,
    items: [{ id: 'afro', label: 'Afro', src: afro }],
  },
  tops: {
    label: 'Tops',
    slot: 'top',
    tintable: true,
    allowNone: true,
    items: [{ id: 'offShoulderSweater', label: 'Off-shoulder sweater', src: shirt }],
  },
  bottom: {
    label: 'Bottom',
    slot: 'bottom',
    tintable: true,
    allowNone: true,
    items: [{ id: 'trousers', label: 'Trousers', src: pants }],
  },
  shoes: {
    label: 'Shoes',
    slot: 'shoes',
    tintable: true,
    allowNone: true,
    items: [{ id: 'heels', label: 'Heels', src: shoes }],
  },
  extras: {
    label: 'Extras',
    tintable: true,
    toggles: true,
    items: [
      { id: 'eyes', label: 'Eyes', src: eyes, alwaysOn: true },
      { id: 'eyeshadow', label: 'Eyeshadow', src: eyeshadow },
      { id: 'blush', label: 'Blush', src: blush },
      { id: 'lipstick', label: 'Lipstick', src: lipstick },
    ],
  },
};

// Order of the six star buttons (3x2 grid, left-to-right, top-to-bottom).
export const CATEGORY_ORDER = ['body', 'hair', 'tops', 'bottom', 'shoes', 'extras'];

// Draw order, bottom -> top. Ids are 'body', an extras id, or an equipped slot.
// Eyes go under the body: the skin bases have transparent holes where the iris
// shows through, and the body's linework then covers the iris edges.
export const LAYER_ORDER = [
  'eyes',
  'body',
  'eyeshadow',
  'blush',
  'lipstick',
  'shoes',
  'bottom',
  'top',
  'hair',
];

// s: 0 and l: 50 reproduces the original grey art exactly.
export const DEFAULT_STATE = {
  skin: 'tan',
  equipped: {
    hair: 'afro',
    top: 'offShoulderSweater',
    bottom: 'trousers',
    shoes: 'heels',
  },
  // Eyes are alwaysOn (the skin bases have see-through eye holes), so no toggle.
  toggles: {
    eyeshadow: false,
    blush: false,
    lipstick: false,
  },
  colors: {
    hair: { h: 25, s: 40, l: 40 },
    top: { h: 270, s: 45, l: 55 },
    bottom: { h: 215, s: 35, l: 45 },
    shoes: { h: 0, s: 0, l: 35 },
    eyes: { h: 30, s: 60, l: 45 },
    eyeshadow: { h: 280, s: 55, l: 50 },
    blush: { h: 350, s: 75, l: 60 },
    lipstick: { h: 350, s: 65, l: 45 },
  },
};

// Every image src, for preloading.
export const ALL_SRCS = Object.values(CATEGORIES).flatMap((c) => c.items.map((i) => i.src));

const findItem = (category, id) => CATEGORIES[category].items.find((i) => i.id === id);

const EXTRA_IDS = new Set(CATEGORIES.extras.items.map((i) => i.id));

const SLOT_TO_CATEGORY =Object.fromEntries(
  Object.entries(CATEGORIES)
    .filter(([, c]) => c.slot)
    .map(([key, c]) => [c.slot, key]),
);

// Turns character state into an ordered list of { id, src, color } to draw.
// color is null for layers that are drawn untinted (the skin base).
export function resolveLayers(state) {
  const layers = [];
  for (const id of LAYER_ORDER) {
    if (id === 'body') {
      const item = findItem('body', state.skin);
      if (item) layers.push({ id, src: item.src, color: null });
    } else if (EXTRA_IDS.has(id)) {
      const item = findItem('extras', id);
      if (item.alwaysOn || state.toggles[id]) layers.push({ id, src: item.src, color: state.colors[id] });
    } else if (SLOT_TO_CATEGORY[id]) {
      const itemId = state.equipped[id];
      const item = itemId && findItem(SLOT_TO_CATEGORY[id], itemId);
      if (item) layers.push({ id, src: item.src, color: state.colors[id] });
    }
  }
  return layers;
}
