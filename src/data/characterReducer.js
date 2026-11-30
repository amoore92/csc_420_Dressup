import { DEFAULT_STATE } from './items.js';

export const initialCharacter = DEFAULT_STATE;

// State shape: { skin, equipped: {hair, top, bottom, shoes}, toggles: {...}, colors: {layerId: {h,s,l}} }
export function characterReducer(state, action) {
  switch (action.type) {
    case 'setSkin':
      return { ...state, skin: action.skin };
    case 'equip':
      return { ...state, equipped: { ...state.equipped, [action.slot]: action.itemId } };
    case 'setToggle':
      return { ...state, toggles: { ...state.toggles, [action.id]: action.on } };
    case 'setColor':
      return {
        ...state,
        colors: { ...state.colors, [action.layer]: { ...state.colors[action.layer], ...action.color } },
      };
    case 'reset':
      return DEFAULT_STATE;
    default:
      throw new Error(`Unknown action: ${action.type}`);
  }
}
