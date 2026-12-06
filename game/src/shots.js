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
    world.message = 'You have the brass key. The door is on the right.';
  } else if (name === 'end') {
    world.px = 1080;
    world.py = 430;
    world.hasKey = true;
    world.escaped = true;
    world.message = 'You made it out. The clock still says 11:47.';
  } else {
    world.message = 'Click the desk. Then the lamp. Then the door.';
  }
  renderer.draw(world);
  renderer.draw(world);
}
