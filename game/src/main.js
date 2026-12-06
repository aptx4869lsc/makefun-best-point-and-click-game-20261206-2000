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

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

let last = performance.now();
let acc = 0;
function frame(now) {
  const dt = Math.min((now - last) / 1000, 0.25);
  last = now;
  acc += dt;
  while (acc >= STEP) {
    step(world, input, STEP);
    input.actions = 0;
    acc -= STEP;
  }
  renderer.draw(world);
  requestAnimationFrame(frame);
}

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (shot === 'start') {
  renderer.draw(world);
  window.__shotReady = true;
} else if (shot === 'play') {
  world.px = 400;
  world.py = 500;
  world.hasKey = true;
  renderer.draw(world);
  window.__shotReady = true;
} else if (shot === 'end') {
  world.escaped = true;
  world.doorOpen = true;
  renderer.draw(world);
  window.__shotReady = true;
} else {
  requestAnimationFrame(frame);
}
