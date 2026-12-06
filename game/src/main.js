// Boot and the one loop: input is read every frame, the world advances in fixed 1/60 s steps
// (several in a slow frame, none in a fast one), and the renderer paints what is there.
// ?seed=N fixes the scene. ?shot=start|play|end stages that scene instead of running the loop,
// paints it twice and sets window.__shotReady for a screenshot.
import { FIELD, PLAYER, STEP } from './config.js';
import { createInput } from './input.js';
import { createRenderer } from './render.js';
import { createWorld, EVENT_CLICK, EVENT_ESCAPE, EVENT_KEY, step } from './world.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const input = createInput(canvas);
const renderer = createRenderer(canvas);
const world = createWorld();

const params = new URLSearchParams(location.search);
const shot = params.get('shot');

function frame(now) {
  if (shot) return;
  const dt = Math.min(0.1, (now - (frame.last ?? now)) / 1000);
  frame.last = now;
  const taken = input.take();
  if (taken.actions) {
    if (taken.actions & ACTION_CLICK) {
      world.px = taken.x;
      world.py = taken.y;
      step(world, EVENT_CLICK);
    }
    if (taken.actions & ACTION_ENTER) step(world, EVENT_KEY);
  }
  for (let t = 0; t < dt; t += STEP) step(world, 0);
  renderer.draw(world);
  requestAnimationFrame(frame);
}

if (shot) {
  stageShot(canvas, shot);
  window.__shotReady = true;
} else {
  requestAnimationFrame(frame);
}
