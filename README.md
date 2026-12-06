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
  importing its PNG and appending it to a category's `items` array. `allowNone` controls
  whether a category offers a "None" tile (on for hair and shoes; off for body, tops and
  bottoms, so the character is never without them). An item can set
  `under: '<layer id>'` to be drawn just below another layer instead of at its slot's usual
  place (e.g. leggings use `under: 'shoes'` so they tuck into shoes and boots).
  `FIXED_LAYERS` holds layers that are always drawn and have no controls; `colorFrom`
  makes one copy another layer's color (the eyebrows sit just under the hair and always
  use the hair color).
- `src/audio/sound.js` – sound effects (`playSfx(name)`) and the looping background music
  (with mute, remembered in `localStorage`).
- `src/render/compose.js` – `tintLayer()` (recoloring), tint cache, `composeCharacter()`
  (shared by the preview and the PNG export), `saveCharacterPNG()`.
- `src/render/room.js` – the changing-room backdrop (canvas).
- `src/hooks/useImages.js` – preloads all art once.
- `src/components/` – screens and UI pieces.

All art is 1440×2560 transparent PNG, pre-aligned, drawn at (0,0). Recolorable layers are
grey; a color of `s: 0, l: 50` reproduces the original grey art.

## Sounds and music

Audio files live in `src/assets/Sounds and Music/`.

| Sound | When it plays |
|---|---|
| `Nameless.mp3` | Background music on every screen, looping. Starts on the first click/key press (browsers block autoplay). Can be muted from Settings. |
| `Clicked_In.wav` | Opening a category from the star menu, putting on an item, picking a skin tone, switching an extra on. |
| `Clicked_Out.wav` | The Back button out of a category, choosing "None" (hair and shoes only), switching an extra off. |
| `Highlight.wav` | Once each time a color slider is grabbed (or nudged with the keyboard). |
| `Menu_Open.wav` / `Menu_Close.wav` | Opening/closing Settings and the Credits page. |
| `Confirm.wav` | Taking a picture (saving the character PNG). |
| `Success.wav` | Pressing Start on the main menu. |

Credits are read from `src/assets/Sounds and Music/credits.txt` and shown from
Settings → Credits.
