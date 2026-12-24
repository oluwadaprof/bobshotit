const OLDEST = 100;
const LARGEST_BALLOON = 200;
const BALLOON_ROOM = 430;

export const clampAge = (age: number) => Math.max(1, Math.min(OLDEST, Math.round(age) || 1));

/** Shrinks the balloons as they multiply, so any age fills about the same space. */
export const balloonSize = (count: number) =>
  Math.min(LARGEST_BALLOON, Math.round(BALLOON_ROOM / Math.sqrt(count || 1)));
