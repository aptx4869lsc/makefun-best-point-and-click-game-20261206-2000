// Pointer and keyboard input. Clicks are queued as bit flags and taken once by the loop,
// so a click between two frames is never lost and never counted twice.

export const ACTION_CLICK = 1;
export const ACTION_ENTER = 2;

export const CONFIRM = new Set(['Space', 'Enter']);

export function createInput(canvas) {
  const state = { actions: 0, x: 0, y: 0 };
  canvas.addEventListener('pointerdown', (e) => {
    state.actions |= ACTION_CLICK;
    state.x = e.offsetX;
    state.y = e.offsetY;
  });
  window.addEventListener('keydown', (e) => {
    if (CONFIRM.has(e.code)) state.actions |= ACTION_ENTER;
  });
  return {
    consume() {
      const a = state.actions;
      state.actions = 0;
      return a;
    },
    get x() { return state.x; },
    get y() { return state.y; },
  };
}
