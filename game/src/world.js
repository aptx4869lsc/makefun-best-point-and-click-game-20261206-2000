// The game's rules and state, with no drawing and no browser in it: the player walks with the
// pointer, clicks hotspots, gathers the key, and escapes through the door. step() advances one
// fixed step and returns what happened as bit flags.
import { CHAIR, DESK, DOOR, FLOOR_Y, KEY, LAMP, PLAYER } from './config.js';

export const EVENT_CLICK = 1;
export const EVENT_KEY = 2;
export const EVENT_ESCAPE = 4;

export function createWorld() {
  return {
    px: PLAYER.start.x,
    py: PLAYER.start.y,
    hasKey: false,
    escaped: false,
    message: 'The Midnight Shift. Find a way out.',
  };
}

export function step(world, dt) {
  if (world.escaped) return EVENT_ESCAPE;
  return 0;
}

export function click(world, x, y) {
  if (world.escaped) return;
  const dxk = Math.hypot(x - KEY.x, y - KEY.y);
  if (dxk < KEY.r + 14 && !world.hasKey) {
    world.hasKey = true;
    world.message = 'You found the brass key.';
    return;
  }
  const inDoor = x > DOOR.x && x < DOOR.x + DOOR.w && y > DOOR.y && y < DOOR.y + DOOR.h;
  if (inDoor) {
    if (world.hasKey) {
      world.escaped = true;
      world.message = 'You escaped.';
    } else {
      world.message = 'The door is locked.';
    }
  }
}

export function interact(world) {
  if (world.escaped) return;
  if (!world.hasKey) world.message = 'Click around. Something must be here.';
}
