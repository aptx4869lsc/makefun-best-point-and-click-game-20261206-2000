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
    drawDoor(world);
    drawDesk(world);
    drawChair();
    drawClock();
    drawLamp(world);
    drawKey(world);
    drawPlayer(world);
    drawHud(world);
  }
  function drawDoor(world) {
    ctx.fillStyle = world.doorOpen ? PALETTE.doorOpen : PALETTE.door;
    ctx.fillRect(DOOR.x, DOOR.y, DOOR.w, DOOR.h);
    ctx.fillStyle = PALETTE.dim;
    ctx.fillRect(DOOR.x + 24, DOOR.y + 50, 12, 12);
  }
  function drawDesk(world) {
    ctx.fillStyle = PALETTE.desk;
    ctx.fillRect(DESK.x, DESK.y, DESK.w, DESK.h);
    ctx.fillStyle = PALETTE.dim;
    ctx.fillRect(DESK.x + 20, DESK.y + 60, 40, 30);
  }
  function drawChair() {
    ctx.fillStyle = PALETTE.chair;
    ctx.fillRect(CHAIR.x, CHAIR.y, CHAIR.w, CHAIR.h);
  }
  function drawClock() {
    ctx.fillStyle = PALETTE.clock;
    ctx.beginPath();
    ctx.arc(CLOCK.x, CLOCK.y, CLOCK.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.bg;
    ctx.fillRect(CLOCK.x - 2, CLOCK.y - 24, 4, 24);
    ctx.fillRect(CLOCK.x, CLOCK.y - 2, 16, 4);
  }
  function drawLamp(world) {
    ctx.fillStyle = PALETTE.lamp;
    ctx.beginPath();
    ctx.arc(LAMP.x, LAMP.y, LAMP.r, 0, Math.PI * 2);
    ctx.fill();
  }
  function drawKey(world) {
    if (world.hasKey) return;
    ctx.fillStyle = PALETTE.key;
    ctx.beginPath();
    ctx.arc(KEY.x, KEY.y, KEY.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(KEY.x - 4, KEY.y, 24, 6);
  }
  function drawPlayer(world) {
    ctx.fillStyle = PALETTE.player;
    ctx.beginPath();
    ctx.arc(world.px, world.py, PLAYER.radius, 0, Math.PI * 2);
    ctx.fill();
  }
  function drawHud(world) {
    ctx.fillStyle = PALETTE.text;
    ctx.font = FONT;
    ctx.textAlign = 'left';
    ctx.fillText(world.escaped ? 'You escaped.' : 'The Midnight Shift', 24, 36);
    ctx.fillText(world.hasKey ? 'Inventory: brass key' : 'Inventory: empty', 24, 60);
    if (world.messageTimer > 0) {
      ctx.fillStyle = PALETTE.dim;
      ctx.fillText(world.message, 24, FIELD.height - 24);
    }
  }
  return { draw };
}
