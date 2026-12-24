import type { KeyboardEvent, PointerEvent } from 'react';

const OVERHANG = 20;
const NUDGE = 24;

const NUDGES: Record<string, readonly [number, number]> = {
  ArrowLeft: [-NUDGE, 0],
  ArrowRight: [NUDGE, 0],
  ArrowUp: [0, -NUDGE],
  ArrowDown: [0, NUDGE],
};

const within = (value: number, room: number) =>
  Math.max(-OVERHANG, Math.min(room + OVERHANG, value));

const place = (sticker: HTMLElement, x: number, y: number) => {
  const wall = sticker.offsetParent as HTMLElement | null;
  if (!wall) return;
  const left = within(x, wall.offsetWidth - sticker.offsetWidth);
  const top = within(y, wall.offsetHeight - sticker.offsetHeight);
  sticker.style.setProperty('--left', `${left}px`);
  sticker.style.setProperty('--top', `${top}px`);
};

const handlePointerDown = (event: PointerEvent<HTMLElement>) => {
  const sticker = event.currentTarget;
  const grabX = event.clientX - sticker.offsetLeft;
  const grabY = event.clientY - sticker.offsetTop;
  const drag = (move: globalThis.PointerEvent) =>
    place(sticker, move.clientX - grabX, move.clientY - grabY);
  const drop = () => sticker.removeEventListener('pointermove', drag);

  sticker.setPointerCapture(event.pointerId);
  sticker.addEventListener('pointermove', drag);
  sticker.addEventListener('lostpointercapture', drop, { once: true });
};

const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
  const nudge = NUDGES[event.key];
  if (!nudge) return;
  event.preventDefault();
  const sticker = event.currentTarget;
  place(sticker, sticker.offsetLeft + nudge[0], sticker.offsetTop + nudge[1]);
};

/** Moves a sticker with a pointer or the arrow keys, writing straight to its position. */
export const stickerHandlers = { onPointerDown: handlePointerDown, onKeyDown: handleKeyDown };
