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
    message: 'Click the desk. Then the lamp. Then the door.',
  };
}

export function step(world, event) {
  if (event & EVENT_CLICK) {
    if (!world.hasKey && near(KEY.x, KEY.y)) {
      world.hasKey = true;
      world.message = 'You have the brass key. The door is on the right.';
      return EVENT_KEY;
    }
    if (near(DOOR.x + DOOR.w / 2, DOOR.y + DOOR.h / 2)) {
      if (world.hasKey) {
        world.escaped = true;
        world.message = 'You made it out. The clock still says 11:47.';
        return EVENT_ESCAPE;
      }
      world.message = 'The door is locked. Find the brass key first.';
    }
  }
  return 0;
}

function near(x, y) {
  return Math.hypot(x - world.px, y - world.py) < 40;
}
