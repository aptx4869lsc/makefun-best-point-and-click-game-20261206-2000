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
    doorOpen: false,
    escaped: false,
    message: 'Find a way out.',
    messageTimer: 0,
  };
}

export function step(world, input, dt) {
  if (world.escaped) return 0;
  let events = 0;
  const dx = input.x - world.px;
  const dy = input.y - world.py;
  const dist = Math.hypot(dx, dy);
  if (dist > 1) {
    const move = Math.min(PLAYER.speed * dt, dist);
    world.px += (dx / dist) * move;
    world.py += (dy / dist) * move;
  }
  world.py = Math.min(world.py, FLOOR_Y);
  if (input.actions & ACTION_CLICK) {
    events |= EVENT_CLICK;
    handleClick(world, input.x, input.y);
  }
  if (world.messageTimer > 0) world.messageTimer -= dt;
  return events;
}

function handleClick(world, x, y) {
  if (hit(x, y, KEY) && !world.hasKey) {
    world.hasKey = true;
    world.message = 'You took the brass key.';
    world.messageTimer = 3;
    return;
  }
  if (hit(x, y, LAMP)) {
    world.message = 'The desk lamp flickers. Nothing else happens.';
    world.messageTimer = 3;
    return;
  }
  if (hit(x, y, CLOCK)) {
    world.message = '03:14. The clock is wrong, or you are.';
    world.messageTimer = 3;
    return;
  }
  if (hit(x, y, CHAIR)) {
    world.message = 'An empty chair. Someone left mid-shift.';
    world.messageTimer = 3;
    return;
  }
  if (hit(x, y, DESK)) {
    world.message = world.hasKey ? 'The drawer is empty now.' : 'The drawer is locked.';
    world.messageTimer = 3;
    return;
  }
  if (hit(x, y, DOOR)) {
    if (world.hasKey) {
      world.doorOpen = true;
      world.escaped = true;
      world.message = 'The door swings open. You are out.';
      world.messageTimer = 4;
    } else {
      world.message = 'The door is locked. You need a key.';
      world.messageTimer = 3;
    }
    return;
  }
  world.message = 'Nothing happens.';
  world.messageTimer = 2;
}

function hit(x, y, obj) {
  if (obj.r != null) return Math.hypot(x - obj.x, y - obj.y) <= obj.r;
  return x >= obj.x && x <= obj.x + obj.w && y >= obj.y && y <= obj.y + obj.h;
}
