import { useEffect, useRef, useState } from 'react';

import { prefersCalm } from '../../../lib/prefers-calm';
import { criticalMedia, loadRemainingMedia, whenPageRendered } from '../lib/page-media';

const WRITING_TIME = 1500;
const LONGEST_WAIT = 8000;
const OPENING_TIME = 750;

export type PreloaderPhase = 'loading' | 'opening' | 'done';

const whenIdle = (task: () => void) =>
  'requestIdleCallback' in window ? window.requestIdleCallback(task) : setTimeout(task, 200);

/** Writes the signature at the pace of the slower of the pen and the network. */
export const usePreloader = () => {
  const signatureRef = useRef<SVGSVGElement>(null);
  const [phase, setPhase] = useState<PreloaderPhase>('loading');

  useEffect(() => {
    const start = performance.now();
    let loaded = 0;
    let total = 1;
    let frame = 0;

    const countMedia = async () => {
      await whenPageRendered();
      const media = criticalMedia();
      total = media.length + 1;
      loaded = 1;
      media.forEach((item) => void item.finally(() => (loaded += 1)));
    };

    const write = (now: number) => {
      const elapsed = now - start;
      const isLate = elapsed > LONGEST_WAIT;
      const pen = prefersCalm() ? 1 : Math.min(1, elapsed / WRITING_TIME);
      const progress = Math.min(pen, isLate ? 1 : loaded / total);
      signatureRef.current?.style.setProperty('--pen', progress.toFixed(3));

      if (progress === 1 && (isLate || loaded === total)) setPhase('opening');
      else frame = requestAnimationFrame(write);
    };

    countMedia().catch(() => {
      loaded = total;
    });
    frame = requestAnimationFrame(write);
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (phase !== 'opening') return undefined;
    const timer = setTimeout(() => setPhase('done'), OPENING_TIME);
    return () => clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (phase === 'done') whenIdle(loadRemainingMedia);
  }, [phase]);

  return { phase, signatureRef };
};
