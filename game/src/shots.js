// The screenshot scenes behind ?shot=start|play|end. Each one stages a representative frame
// of the real game, so the same query always gives the same frame.
import { createWorld } from './world.js';
import { createRenderer } from './render.js';

export function stageShot(canvas, name) {
  const renderer = createRenderer(canvas);
  const world = createWorld();
  if (name === 'play') {
    world.px = 400;
    world.py = 500;
    world.hasKey = true;
  }
  if (name === 'end') {
    world.escaped = true;
    world.doorOpen = true;
  }
  renderer.draw(world);
  return world;
}
