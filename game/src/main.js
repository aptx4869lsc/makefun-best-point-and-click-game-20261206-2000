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
const seed = Number(params.get('seed') || 1);
const shot = params.get('shot');

if (shot) {
  stageShot(canvas, shot);
  window.__shotReady = true;
} else {
  let last = performance.now();
  function frame(now) {
    let dt = (now - last) / 1000;
    last = now;
    if (dt > 0.25) dt = 0.25;
    let acc = dt;
    while (acc >= STEP) {
      const acts = input.consume();
      if (acts & ACTION_CLICK) world.click(input.x, input.y);
      if (acts & ACTION_ENTER) world.interact();
      const ev = step(world, STEP);
      if (ev & EVENT_ESCAPE) break;
      acc -= STEP;
    }
    renderer.draw(world);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
