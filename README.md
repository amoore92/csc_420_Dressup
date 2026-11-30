# Dress Up

A dress-up / character customizer built with React + Vite (plain CSS, no UI libraries).

## Run

```
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Where things live

- `src/data/items.js` – categories, items, `LAYER_ORDER`, default character. Add an item by
  importing its PNG and appending it to a category's `items` array.
- `src/render/compose.js` – `tintLayer()` (recoloring), tint cache, `composeCharacter()`
  (shared by the preview and the PNG export), `saveCharacterPNG()`.
- `src/render/room.js` – the changing-room backdrop (canvas).
- `src/hooks/useImages.js` – preloads all art once.
- `src/components/` – screens and UI pieces.

All art is 1440×2560 transparent PNG, pre-aligned, drawn at (0,0). Recolorable layers are
grey; a color of `s: 0, l: 50` reproduces the original grey art.
