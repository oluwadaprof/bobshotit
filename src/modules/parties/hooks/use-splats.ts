import { useRef, useState, type MouseEvent } from 'react';

const MOST_SPLATS = 12;
const COLOURS = ['#8e1509', '#0b6e73', '#0b6e73'];

export interface Splat {
  id: number;
  x: number;
  y: number;
  size: number;
  turn: number;
  colour: string;
}

const createSplat = (id: number, x: number, y: number): Splat => ({
  id,
  x,
  y,
  size: 130 + ((id * 67) % 170),
  turn: (id * 73) % 360,
  colour: COLOURS[id % COLOURS.length],
});

export const useSplats = () => {
  const nextId = useRef(1);
  const [splats, setSplats] = useState<Splat[]>([]);

  const throwAt = (x: number, y: number) => {
    const splat = createSplat(nextId.current, x, y);
    nextId.current += 1;
    setSplats((current) => [...current.slice(1 - MOST_SPLATS), splat]);
  };

  const throwAtPointer = ({ target, currentTarget, clientX, clientY }: MouseEvent<HTMLElement>) => {
    if ((target as Element).closest('a, button')) return;
    const box = currentTarget.getBoundingClientRect();
    throwAt(clientX - box.left, clientY - box.top);
  };

  const throwAnywhere = ({ currentTarget }: MouseEvent<HTMLElement>) => {
    const hero = currentTarget.closest('section');
    if (!hero) return;
    throwAt(
      (0.1 + 0.8 * Math.random()) * hero.offsetWidth,
      (0.15 + 0.7 * Math.random()) * hero.offsetHeight,
    );
  };

  return { splats, throwAtPointer, throwAnywhere };
};
