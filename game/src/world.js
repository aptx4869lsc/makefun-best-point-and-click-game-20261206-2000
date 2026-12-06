// The game's rules and state, with no drawing and no browser in it: the player walks with the
// pointer, clicks hotspots, gathers the key, and escapes through the door. step() advances one
// fixed step and returns what happened as bit flags.
import { CHAIR, DESK, DOOR, KEY, LAMP, PLAYER } from './config.js';

export const EVENT_CLICK = 1;
export const EVENT_KEY = 2;
export const EVENT_ESCAPE = 4;

export function createWorld() {
  return {
    px: PLAYER.start.x,
    py: PLAYER.start.y,
    hasKey: false,
    escaped: false,
    message: 'Click around. Find a way out.',
  };
}

export function step(world, dt) {
  if (world.escaped) return 0;
  return 0;
}

export function click(world, x, y) {
  if (world.escaped) return 0;
  if (dist(x, y, KEY.x, KEY.y) < KEY.r + 6 && !world.hasKey) {
    world.hasKey = true;
    world.message = 'You found the brass key.';
    return EVENT_KEY;
  }
  if (dist(x, y, DOOR.x + DOOR.w / 2, DOOR.y + DOOR.h / 2) < 60) {
    if (world.hasKey) {
      world.escaped = true;
      world.message = 'You escaped. The night shift ends.';
      return EVENT_ESCAPE;
    }
    world.message = 'Locked. You need a key.';
  }
  if (dist(x, y, LAMP.x, LAMP.y) < LAMP.r + 6) {
    world.message = 'The lamp is warm. Nothing else.';
  }
  return EVENT_CLICK;
}

function dist(x1, y1, x2, y2) {
  const dx = x1 - x2;
  const dy = y1 - y2;
  return Math.sqrt(dx * dx + dy * dy);
}
