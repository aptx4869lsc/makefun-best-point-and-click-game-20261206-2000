// All tuning numbers and colours in one place. The scene is a fixed 1280x720 logical area;
// the renderer scales it to the window, so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 720 };

export const STEP = 1 / 60;

export const PLAYER = {
  radius: 11,
  speed: 260,
  start: { x: 640, y: 660 },
};

export const DOOR = { x: 1180, y: 360, w: 60, h: 120 };

export const KEY = { x: 180, y: 560, r: 14 };

export const CHAIR = { x: 520, y: 470, w: 90, h: 90 };

export const DESK = { x: 760, y: 430, w: 220, h: 120 };

export const LAMP = { x: 900, y: 380, r: 18 };

export const CLOCK = { x: 300, y: 180, r: 40 };

export const FLOOR_Y = 620;

export const PALETTE = {
  bg: '#07090d',
  wall: '#141a24',
  floor: '#1b2230',
  player: '#e8e2d0',
  door: '#3a2a1a',
  doorOpen: '#6b4a2a',
  key: '#d8b24a',
  chair: '#2a3340',
  desk: '#2e2418',
  lamp: '#f2c14e',
  clock: '#9fb0c8',
  text: '#e8e2d0',
  dim: '#5a6478',
};

export const FONT = '16px monospace';
