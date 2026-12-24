export const STRIP_WIDTH = 44;
export const CAMERA_HEIGHT = 34;

const CENTRE = STRIP_WIDTH / 2;
const TOP_GAP = 12;
const FLOOR_GAP = 8;
const SHORTEST_LEG = 52;
const NARROW_STANCE = 10;
const WIDE_STANCE = 18;

/** Where each telescoping section ends along the leg, and how thick it is. */
const SECTIONS = [
  { from: 0, to: 0.36, width: 4 },
  { from: 0.36, to: 0.7, width: 3 },
  { from: 0.7, to: 1, width: 2 },
] as const;

const SIDES = [-1, 0, 1];
const BRACE_AT = 0.36;
const CLAMPS_AT = [0.36, 0.7];
const CLAMP_SIZE = 5;

export interface ScrollMetrics {
  scrollTop: number;
  scrollHeight: number;
  viewportHeight: number;
}

export const canScroll = ({ scrollHeight, viewportHeight }: ScrollMetrics) =>
  scrollHeight - viewportHeight > 1;

export const scrollProgress = ({ scrollTop, scrollHeight, viewportHeight }: ScrollMetrics) => {
  const distance = scrollHeight - viewportHeight;
  return distance > 0 ? Math.min(1, Math.max(0, scrollTop / distance)) : 0;
};

/** How far the camera can travel between its highest and lowest standing height. */
export const cameraTravel = (viewportHeight: number) =>
  Math.max(1, viewportHeight - TOP_GAP - CAMERA_HEIGHT - SHORTEST_LEG - FLOOR_GAP);

export const cameraTop = (progress: number, viewportHeight: number) =>
  TOP_GAP + progress * cameraTravel(viewportHeight);

const round = (value: number) => Math.round(value * 10) / 10;

export interface TripodLegs {
  sections: { path: string; width: number }[];
  brace: string;
  clamps: string;
}

/** Legs from the camera to the floor. Like the real thing, they spread as it is lowered. */
export const tripodLegs = (progress: number, viewportHeight: number): TripodLegs => {
  const hip = cameraTop(progress, viewportHeight) + CAMERA_HEIGHT;
  const length = viewportHeight - FLOOR_GAP - hip;
  const stance = NARROW_STANCE + (WIDE_STANCE - NARROW_STANCE) * progress ** 2;
  const clampAt = (side: number, along: number) =>
    `M${round(CENTRE + side * stance * along - CLAMP_SIZE / 2)} ${round(hip + length * along)}h${CLAMP_SIZE}`;
  const pointAt = (side: number, along: number) =>
    `${round(CENTRE + side * stance * along)} ${round(hip + length * along)}`;

  return {
    sections: SECTIONS.map(({ from, to, width }) => ({
      width,
      path: SIDES.map((side) => `M${pointAt(side, from)}L${pointAt(side, to)}`).join(''),
    })),
    brace: `M${pointAt(-1, BRACE_AT)}L${pointAt(1, BRACE_AT)}`,
    clamps: CLAMPS_AT.flatMap((along) => SIDES.map((side) => clampAt(side, along))).join(''),
  };
};
