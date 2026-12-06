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
    world.message = 'You found the brass key.';
  } else if (name === 'end') {
    world.px = 1120;
    world.py = 430;
    world.hasKey = true;
    world.message = 'You escaped. The night shift ends.';
  } else {
    world.message = 'Click around. Find a way out.';
  }
  renderer.draw(world);
  renderer.draw(world);
}
