import { OCCASIONS, type Occasion } from '../../constants/occasions';

type Vector = readonly [number, number, number];

interface LensForm {
  /** Where the lens looks in the photo: focus x, focus y, and the share of its height it spans. */
  focus: Vector;
  stiffness: number;
  damping: number;
  rim: Vector;
  dot: Vector;
}

export const LENS_FORMS: Record<Occasion, LensForm> = {
  weddings: {
    focus: [0.61, 0.55, 0.7],
    stiffness: 14,
    damping: 7.5,
    rim: [0.98, 0.93, 1],
    dot: [0.54, 0.31, 0.62],
  },
  events: {
    focus: [0.38, 0.42, 0.8],
    stiffness: 34,
    damping: 10,
    rim: [1, 0.77, 0.42],
    dot: [1, 0.77, 0.42],
  },
  official: {
    focus: [0.47, 0.35, 0.62],
    stiffness: 130,
    damping: 23,
    rim: [1, 1, 1],
    dot: [0.06, 0.36, 0.76],
  },
  birthdays: {
    focus: [0.48, 0.31, 0.5],
    stiffness: 90,
    damping: 8,
    rim: [1, 0.86, 0.9],
    dot: [0.7, 0.08, 0.31],
  },
  parties: {
    focus: [0.55, 0.46, 0.84],
    stiffness: 120,
    damping: 9,
    rim: [0.35, 0.9, 0.92],
    dot: [1, 0.82, 0.23],
  },
  raves: {
    focus: [0.5, 0.42, 0.8],
    stiffness: 420,
    damping: 30,
    rim: [0.78, 0.94, 0.16],
    dot: [0.78, 0.94, 0.16],
  },
};

/** The six forms' colours mixed by how much of each is showing. */
export const mixColour = (weights: Float32Array, key: 'rim' | 'dot'): number[] =>
  [0, 1, 2].map((channel) =>
    OCCASIONS.reduce(
      (sum, occasion, index) =>
        sum + Math.max(0, weights[index]) * LENS_FORMS[occasion][key][channel],
      0,
    ),
  );
