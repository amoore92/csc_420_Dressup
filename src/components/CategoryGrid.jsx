import { CATEGORIES, CATEGORY_ORDER } from '../data/items.js';
import StarButton from './StarButton.jsx';

export default function CategoryGrid({ onSelect }) {
  return (
    <div className="category-grid">
      {CATEGORY_ORDER.map((key) => (
        <StarButton key={key} label={CATEGORIES[key].label} onClick={() => onSelect(key)} />
      ))}
    </div>
  );
}
