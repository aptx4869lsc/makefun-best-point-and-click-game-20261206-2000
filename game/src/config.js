// All tuning numbers and colours in one place. The scene is a fixed 1280x720 logical area;
// the renderer scales it to the window, so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 720 };

export const STEP = 1 / 60;

export const PLAYER = {
  radius: 11,
  speed: 260,
  start: { x: 640, y: 660 },
};

export const FLOOR_Y = 560;

export const DESK = { x: 120, y: 430, w: 220, h: 90 };
export const CHAIR = { x: 250, y: 520, w: 60, h: 80 };
export const LAMP = { x: 150, y: 360, r: 26 };
export const KEY = { x: 210, y: 470, r: 12 };
export const DOOR = { x: 1060, y: 300, w: 140, h: 260 };

export const CLOCK = { x: 640, y: 120, r: 46 };

export const PALETTE = {
  bg: '#07090d',
  floor: '#141a22',
  wall: '#1d2530',
  desk: '#3a2f22',
  chair: '#2b2318',
  lamp: '#f2c14e',
  key: '#e0a83c',
  door: '#4a3b28',
  doorOpen: '#101418',
  player: '#e8edf2',
  text: '#dfe6ee',
  dim: '#8b97a5',
};

export const FONT = '16px "Segoe UI", system-ui, sans-serif';
