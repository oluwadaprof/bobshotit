import type { PointerEvent } from 'react';

interface RippleOptions {
  /** The custom property each child reads, and its value right under the pointer. */
  property: `--${string}`;
  height: number;
  unit?: string;
  /** Higher is narrower. */
  sharpness: number;
  alternate?: boolean;
}

const eachChild = (parent: HTMLElement, apply: (child: HTMLElement, index: number) => void) =>
  Array.from(parent.children).forEach((child, index) => apply(child as HTMLElement, index));

/** Pushes a row of children up in a bell curve that follows the pointer. */
export const createRipple = ({
  property,
  height,
  unit = '',
  sharpness,
  alternate = false,
}: RippleOptions) => ({
  onPointerMove: ({ currentTarget, clientX }: PointerEvent<HTMLElement>) => {
    const box = currentTarget.getBoundingClientRect();
    const pointer = (clientX - box.left) / box.width;
    const count = currentTarget.children.length;

    eachChild(currentTarget, (child, index) => {
      const distance = pointer - (index + 0.5) / count;
      const direction = alternate && index % 2 === 0 ? -1 : 1;
      const value = direction * height * Math.exp(-sharpness * distance ** 2);
      child.style.setProperty(property, `${value.toFixed(2)}${unit}`);
    });
  },
  onPointerLeave: ({ currentTarget }: PointerEvent<HTMLElement>) =>
    eachChild(currentTarget, (child) => child.style.removeProperty(property)),
});
