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

export const DESK = { x: 120, y: 380, w: 260, h: 120 };
export const CHAIR = { x: 250, y: 520, w: 60, h: 60 };
export const LAMP = { x: 250, y: 300, r: 26 };
export const DOOR = { x: 1080, y: 300, w: 120, h: 260 };
export const KEY = { x: 250, y: 470, r: 12 };

export const PALETTE = {
  bg: '#07090d',
  floor: '#141a22',
  wall: '#1d2530',
  desk: '#3a2c20',
  chair: '#4a3826',
  lamp: '#f2c14e',
  door: '#5a4632',
  doorOpen: '#0d1117',
  key: '#e8c25a',
  player: '#7fb3ff',
  text: '#d7e3ee',
  dim: '#8fa0b3',
};

export const FONT = '16px ui-monospace, monospace';
