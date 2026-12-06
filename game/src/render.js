// Drawing only: the world's state in, pixels out. The 1280x720 scene is scaled to fit the window
// and centred, the margin filled with the backdrop colour. Flat rectangles and circles, canvas
// text for the HUD and messages.
import { CHAIR, CLOCK, DESK, DOOR, FIELD, FLOOR_Y, FONT, KEY, LAMP, PALETTE, PLAYER } from './config.js';

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  function draw(world) {
    const scale = Math.min(canvas.width / FIELD.width, canvas.height / FIELD.height);
    const ox = (canvas.width - FIELD.width * scale) / 2;
    const oy = (canvas.height - FIELD.height * scale) / 2;
    ctx.setTransform(scale, 0, 0, scale, ox, oy);
    ctx.fillStyle = PALETTE.bg;
    ctx.fillRect(0, 0, FIELD.width, FIELD.height);
    ctx.fillStyle = PALETTE.wall;
    ctx.fillRect(0, 0, FIELD.width, FLOOR_Y);
    ctx.fillStyle = PALETTE.floor;
    ctx.fillRect(0, FLOOR_Y, FIELD.width, FIELD.height - FLOOR_Y);
    ctx.fillStyle = PALETTE.desk;
    ctx.fillRect(DESK.x, DESK.y, DESK.w, DESK.h);
    ctx.fillStyle = PALETTE.chair;
    ctx.fillRect(CHAIR.x, CHAIR.y, CHAIR.w, CHAIR.h);
    ctx.fillStyle = PALETTE.lamp;
    ctx.beginPath();
    ctx.arc(LAMP.x, LAMP.y, LAMP.r, 0, Math.PI * 2);
    ctx.fill();
    if (!world.hasKey) {
      ctx.fillStyle = PALETTE.key;
      ctx.beginPath();
      ctx.arc(KEY.x, KEY.y, KEY.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = world.escaped ? PALETTE.doorOpen : PALETTE.door;
    ctx.fillRect(DOOR.x, DOOR.y, DOOR.w, DOOR.h);
    ctx.fillStyle = PALETTE.player;
    ctx.beginPath();
    ctx.arc(world.px, world.py, PLAYER.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.dim;
    ctx.beginPath();
    ctx.arc(CLOCK.x, CLOCK.y, CLOCK.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.text;
    ctx.font = FONT;
    ctx.textAlign = 'center';
    ctx.fillText(world.message, FIELD.width / 2, FIELD.height - 24);
  }
  return { draw };
}
