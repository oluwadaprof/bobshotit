import type { Occasion } from '../../constants/occasions';

import { aimAt, createFormSpring, type PointerAim } from './lens-motion';
import { createLensScene, type LensPhotos, type LensPlace } from './lens-scene';

const IDLE_FRAME = 45;
const LONGEST_STEP = 0.034;

interface LensOptions {
  canvas: HTMLCanvasElement;
  photos: LensPhotos;
  occasion: Occasion;
  getPlace: () => LensPlace;
  onUnavailable: () => void;
}

export interface Lens {
  setOccasion: (occasion: Occasion) => void;
  setBpm: (bpm: number) => void;
  pointAt: (clientX: number, clientY: number) => void;
  release: () => void;
  destroy: () => void;
}

const REST: PointerAim = { tilt: [0, 0], direction: [0, 0, 1], isNear: false };

export const createLens = ({
  canvas,
  photos,
  occasion: initialOccasion,
  getPlace,
  onUnavailable,
}: LensOptions): Lens => {
  const spring = createFormSpring(initialOccasion);
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  const rotation: [number, number] = [0, 0];

  let scene: ReturnType<typeof createLensScene> = null;
  let occasion = initialOccasion;
  let aim = REST;
  let bpm = 0;
  let bulge = 0;
  let time = 0;
  let lastFrame = 0;
  let request = 0;
  let nap = 0;
  let isVisible = false;
  let isPointed = false;
  let isMoving = false;
  let isDestroyed = false;

  const wake = () => {
    if (!request && !isDestroyed) request = requestAnimationFrame(tick);
  };

  const ensureScene = () => {
    if (scene) return true;
    try {
      scene = createLensScene(canvas, photos, wake);
    } catch {
      scene = null;
    }
    if (!scene) {
      destroy();
      onUnavailable();
    }
    return Boolean(scene);
  };

  const pulseNow = () => (bpm && !calm.matches ? (1 - (((time * bpm) / 60) % 1)) ** 3 : 0);

  const advance = (gap: number) => {
    const delta = Math.min(LONGEST_STEP, gap / 1000 || 0.016);
    const ease = 1 - Math.exp(-delta * 6);
    const sway = isPointed || calm.matches ? 0 : 0.12 * Math.sin(time * 0.5);

    if (!calm.matches) time += Math.min(0.05, gap / 1000 || 0);
    isMoving = spring.step(occasion, delta);
    rotation[0] += (aim.tilt[0] - rotation[0]) * ease;
    rotation[1] += (aim.tilt[1] + sway - rotation[1]) * ease;
    bulge += ((aim.isNear ? 1 : 0) - bulge) * ease;
  };

  const tick = (now: number) => {
    request = 0;
    if (isDestroyed || !isVisible || !ensureScene()) return;

    const gap = now - lastFrame;
    const isIdle = !calm.matches && !isPointed && !isMoving;
    if (isIdle && gap < IDLE_FRAME) {
      window.clearTimeout(nap);
      nap = window.setTimeout(wake, IDLE_FRAME - gap);
      return;
    }

    lastFrame = now;
    advance(gap);
    scene?.draw({
      weights: spring.weights,
      time,
      pulse: pulseNow(),
      rotation,
      direction: aim.direction,
      bulge,
      place: getPlace(),
    });
    if (!calm.matches || isPointed || isMoving) wake();
  };

  const visibility = new IntersectionObserver((entries) => {
    isVisible = Boolean(entries.at(-1)?.isIntersecting);
    if (isVisible) wake();
  });
  const resize = new ResizeObserver(wake);

  const setOccasion = (next: Occasion) => {
    occasion = next;
    if (calm.matches) spring.snapTo(next);
    wake();
  };

  const setBpm = (next: number) => {
    bpm = next;
    wake();
  };

  const pointAt = (clientX: number, clientY: number) => {
    const box = canvas.getBoundingClientRect();
    aim = aimAt(clientX - box.left, clientY - box.top, getPlace());
    isPointed = true;
    wake();
  };

  const release = () => {
    aim = { ...REST, direction: aim.direction };
    isPointed = false;
    wake();
  };

  const destroy = () => {
    isDestroyed = true;
    window.clearTimeout(nap);
    cancelAnimationFrame(request);
    visibility.disconnect();
    resize.disconnect();
    calm.removeEventListener('change', wake);
    scene?.dispose();
  };

  calm.addEventListener('change', wake);
  visibility.observe(canvas);
  resize.observe(canvas);

  return { setOccasion, setBpm, pointAt, release, destroy };
};
