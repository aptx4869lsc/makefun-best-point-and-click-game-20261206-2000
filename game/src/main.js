// Boot and the one loop: input is read every frame, the world advances in fixed 1/60 s steps
// (several in a slow frame, none in a fast one), and the renderer paints what is there.
// ?seed=N fixes the scene. ?shot=start|play|end stages that scene instead of running the loop,
// paints it twice and sets window.__shotReady for a screenshot.
import { FIELD, PLAYER, STEP } from './config.js';
import { createInput } from './input.js';
import { createRenderer } from './render.js';
import { createWorld, EVENT_CLICK, EVENT_ESCAPE, EVENT_KEY, step } from './world.js';

const canvas = document.getElementById('game');
const input = createInput(canvas);
const renderer = createRenderer(canvas);
const world = createWorld();

const params = new URLSearchParams(location.search);
const shot = params.get('shot');

function frame(t) {
  if (shot) {
    renderer.draw(world);
    window.__shotReady = true;
    return;
  }
  const actions = input.consume();
  if (actions) world.handle(actions, input.state.x, input.state.y);
  world.px += 0; // movement handled in world.step via pointer target
  step(world, STEP);
  renderer.draw(world);
  requestAnimationFrame(frame);
}

if (shot === 'start') {
  world.px = PLAYER.start.x;
  world.py = PLAYER.start.y;
} else if (shot === 'play') {
  world.px = 400;
  world.py = 500;
  world.hasKey = true;
} else if (shot === 'end') {
  world.escaped = true;
}

requestAnimationFrame(frame);
