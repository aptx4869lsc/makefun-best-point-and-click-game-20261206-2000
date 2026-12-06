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
    message: 'Click around. Find the brass key.',
  };
}

function inside(x, y, r) {
  return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}

export function handle(world, actions, x, y) {
  if (!(actions & 1)) return;
  if (!world.hasKey && Math.hypot(x - KEY.x, y - KEY.y) < KEY.r + 6) {
    world.hasKey = true;
    world.message = 'Brass key acquired. The door is on the right.';
    return;
  }
  if (inside(x, y, DOOR)) {
    if (world.hasKey) {
      world.escaped = true;
      world.message = 'You are out. The night shift never noticed.';
    } else {
      world.message = 'Locked. You need the key.';
    }
  }
}

export function step(world, dt) {
  // walk toward the last clicked point, capped at PLAYER.speed
  if (world.target) {
    const dx = world.target.x - world.px;
    const dy = world.target.y - world.py;
    const d = Math.hypot(dx, dy);
    if (d > 1) {
      const move = Math.min(PLAYER.speed * dt, d);
      world.px += (dx / d) * move;
      world.py += (dy / d) * move;
    } else {
      world.target = null;
    }
  }
}
