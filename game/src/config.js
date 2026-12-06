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

export const DESK = { x: 120, y: 380, w: 220, h: 90 };
export const CHAIR = { x: 360, y: 470, w: 60, h: 60 };
export const LAMP = { x: 230, y: 300, r: 26 };
export const KEY = { x: 250, y: 360, r: 14 };
export const DOOR = { x: 1120, y: 300, w: 90, h: 260 };
export const CLOCK = { x: 640, y: 120, r: 40 };

export const PALETTE = {
  bg: '#07090d',
  floor: '#1a1f29',
  wall: '#11151d',
  desk: '#3a2f22',
  chair: '#2b2318',
  lamp: '#e8b84b',
  key: '#d9a441',
  door: '#4a3a28',
  player: '#7fb3d5',
  text: '#d8dee9',
};

export const FONT = '16px monospace';
