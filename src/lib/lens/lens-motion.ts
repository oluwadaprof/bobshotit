import { OCCASIONS, type Occasion } from '../../constants/occasions';

import { LENS_FORMS } from './lens-forms';
import type { LensPlace } from './lens-scene';

const SETTLED = 0.004;
const STEPS = 2;
const REACH = 1.25;

const clampUnit = (value: number) => Math.max(-1, Math.min(1, value));

const weightsOf = (occasion: Occasion) =>
  Float32Array.from(OCCASIONS, (name) => (name === occasion ? 1 : 0));

/** Springs one weight per form, so changing occasion overshoots or glides as that occasion does. */
export const createFormSpring = (initial: Occasion) => {
  const weights = weightsOf(initial);
  const speeds = new Float32Array(OCCASIONS.length);

  const snapTo = (occasion: Occasion) => {
    weights.set(weightsOf(occasion));
    speeds.fill(0);
  };

  const step = (occasion: Occasion, delta: number) => {
    const { stiffness, damping } = LENS_FORMS[occasion];
    let isMoving = false;

    OCCASIONS.forEach((name, index) => {
      const goal = name === occasion ? 1 : 0;
      for (let pass = 0; pass < STEPS; pass += 1) {
        const force = (goal - weights[index]) * stiffness - speeds[index] * damping;
        speeds[index] += (force * delta) / STEPS;
        weights[index] += (speeds[index] * delta) / STEPS;
      }
      if (Math.abs(goal - weights[index]) + Math.abs(speeds[index]) > SETTLED) isMoving = true;
    });

    return isMoving;
  };

  return { weights, snapTo, step };
};

export interface PointerAim {
  tilt: readonly [number, number];
  direction: readonly [number, number, number];
  isNear: boolean;
}

/** Turns a pointer position into the lens's tilt and the spot on its surface that swells. */
export const aimAt = (x: number, y: number, place: LensPlace): PointerAim => {
  const across = (x - place.x) / place.radius;
  const up = -(y - place.y) / place.radius;
  const distance = Math.hypot(across, up);
  const depth = Math.sqrt(Math.max(0.05, 1 - Math.min(distance, 1) ** 2));
  const length = Math.hypot(across, up, depth);

  return {
    tilt: [-clampUnit(up) * 0.22, clampUnit(across) * 0.3],
    direction: [across / length, up / length, depth / length],
    isNear: distance < REACH,
  };
};
