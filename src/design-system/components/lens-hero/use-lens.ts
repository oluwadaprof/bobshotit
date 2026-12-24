import { useEffect, useRef, useState, type PointerEvent } from 'react';

import { OCCASIONS, type Occasion } from '../../../constants/occasions';
import type { Lens } from '../../../lib/lens/create-lens';
import type { LensPhotos } from '../../../lib/lens/lens-scene';

const LENS_FILL = 0.9;

const collectPhotos = (spot: HTMLElement): LensPhotos =>
  Object.fromEntries(
    OCCASIONS.flatMap((occasion) => {
      const image = spot.querySelector<HTMLImageElement>(`[data-photo='${occasion}'] img`);
      return image ? [[occasion, image]] : [];
    }),
  );

export const useLens = (occasion: Occasion, bpm: number) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const spotRef = useRef<HTMLElement>(null);
  const lensRef = useRef<Lens | null>(null);
  const latest = useRef({ occasion, bpm });
  const [isFlat, setIsFlat] = useState(false);

  latest.current = { occasion, bpm };

  useEffect(() => {
    let isActive = true;

    const mountLens = async () => {
      const { createLens } = await import('../../../lib/lens/create-lens');
      const canvas = canvasRef.current;
      const spot = spotRef.current;
      if (!isActive || !canvas || !spot) return;

      lensRef.current = createLens({
        canvas,
        photos: collectPhotos(spot),
        occasion: latest.current.occasion,
        getPlace: () => {
          const stage = canvas.getBoundingClientRect();
          const box = spot.getBoundingClientRect();
          return {
            x: box.left - stage.left + box.width / 2,
            y: box.top - stage.top + box.height / 2,
            radius: (box.width / 2) * LENS_FILL,
          };
        },
        onUnavailable: () => setIsFlat(true),
      });
      lensRef.current.setBpm(latest.current.bpm);
    };

    mountLens().catch(() => setIsFlat(true));

    return () => {
      isActive = false;
      lensRef.current?.destroy();
      lensRef.current = null;
    };
  }, []);

  useEffect(() => lensRef.current?.setOccasion(occasion), [occasion]);
  useEffect(() => lensRef.current?.setBpm(bpm), [bpm]);

  const handlePointerMove = ({ clientX, clientY }: PointerEvent) =>
    lensRef.current?.pointAt(clientX, clientY);
  const handlePointerLeave = () => lensRef.current?.release();

  return { canvasRef, spotRef, isFlat, handlePointerMove, handlePointerLeave };
};
