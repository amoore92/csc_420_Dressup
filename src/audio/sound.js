// Sound effects and background music. Module-level singletons, so the music
// keeps playing across every screen (menu, game, settings, credits).
import clickedIn from '../assets/Sounds and Music/Clicked_In.wav';
import clickedOut from '../assets/Sounds and Music/Clicked_Out.wav';
import highlight from '../assets/Sounds and Music/Highlight.wav';
import menuOpen from '../assets/Sounds and Music/Menu_Open.wav';
import menuClose from '../assets/Sounds and Music/Menu_Close.wav';
import confirm from '../assets/Sounds and Music/Confirm.wav';
import success from '../assets/Sounds and Music/Success.wav';
import nameless from '../assets/Sounds and Music/Nameless.mp3';

const SFX_SRCS = { clickIn: clickedIn, clickOut: clickedOut, highlight, menuOpen, menuClose, confirm, success };

const sfx = Object.fromEntries(
  Object.entries(SFX_SRCS).map(([name, src]) => {
    const audio = new Audio(src);
    audio.preload = 'auto';
    return [name, audio];
  }),
);

// name: 'clickIn' | 'clickOut' | 'highlight' | 'menuOpen' | 'menuClose' | 'confirm' | 'success'
export function playSfx(name) {
  const audio = sfx[name];
  if (!audio) return;
  audio.currentTime = 0;
  audio.play().catch(() => {}); // blocked before the first user gesture; ignore
}

// ---------- Background music ----------

const MUTE_KEY = 'dressup.musicMuted';
const music = new Audio(nameless);
music.loop = true;
music.volume = 0.4;
music.preload = 'auto';

let muted = false;
try {
  muted = localStorage.getItem(MUTE_KEY) === '1';
} catch {
  // storage unavailable (private mode etc.); default to unmuted
}

export const isMusicMuted = () => muted;

export function setMusicMuted(value) {
  muted = value;
  try {
    localStorage.setItem(MUTE_KEY, value ? '1' : '0');
  } catch {
    // ignore
  }
  if (muted) music.pause();
  else music.play().catch(() => {});
}

/**
 * Browsers block audio until the user interacts with the page, so try to start
 * right away and otherwise start on the first pointer/key press. Returns a
 * cleanup function (for useEffect).
 */
export function installMusicAutostart() {
  const start = () => {
    if (!muted && music.paused) music.play().catch(() => {});
  };
  const onGesture = () => {
    start();
    cleanup();
  };
  const cleanup = () => {
    window.removeEventListener('pointerdown', onGesture, true);
    window.removeEventListener('keydown', onGesture, true);
  };
  window.addEventListener('pointerdown', onGesture, true);
  window.addEventListener('keydown', onGesture, true);
  start();
  return cleanup;
}
