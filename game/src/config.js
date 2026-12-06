// All tuning numbers and colours in one place. The scene is a fixed 1280x720 logical area;
// the renderer scales it to the window, so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 720 };

export const STEP = 1 / 60;

export const PLAYER = {
  radius: 11,
  speed: 260,
  start: { x: 640, y: 660 },
};

export const FLOOR_Y = 600;

export const DESK = { x: 120, y: 470, w: 220, h: 90 };
export const CHAIR = { x: 360, y: 500, w: 50, h: 90 };
export const LAMP = { x: 230, y: 380, r: 26 };
export const KEY = { x: 250, y: 455, r: 9 };
export const DOOR = { x: 1120, y: 360, w: 90, h: 240 };
export const CLOCK = { x: 640, y: 120, r: 40 };

export const PALETTE = {
  floor: '#1a1f2b',
  wall: '#10141c',
  desk: '#3a2a1c',
  chair: '#2a1d12',
  lamp: '#f2c14e',
  key: '#e0a82e',
  door: '#4a3320',
  player: '#e8e8e8',
  text: '#cfd6e4',
};

export const FONT = '16px monospace';
