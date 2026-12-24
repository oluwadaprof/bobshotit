import { useEffect, useRef, useState, type PointerEvent } from 'react';

import {
  cameraTop,
  cameraTravel,
  canScroll,
  scrollProgress,
  tripodLegs,
  type ScrollMetrics,
} from './tripod-geometry';

const PAGE_STEP = 0.9;
const MOST_TILT = 14;
const REST_DELAY = 120;

const readMetrics = (): ScrollMetrics => ({
  scrollTop: window.scrollY,
  scrollHeight: document.documentElement.scrollHeight,
  viewportHeight: window.innerHeight,
});

/** Draws straight to the DOM on scroll, so following the page never re-renders React. */
export const useTripodScroll = () => {
  const stripRef = useRef<HTMLElement>(null);
  const cameraRef = useRef<HTMLElement>(null);
  const dragStart = useRef<{ pointer: number; scroll: number } | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    let frame = 0;
    let rest = 0;
    let lastScroll = window.scrollY;

    const tiltCamera = (degrees: number) =>
      cameraRef.current?.style.setProperty('--tilt', `${degrees.toFixed(1)}deg`);

    const draw = () => {
      frame = 0;
      const strip = stripRef.current;
      if (!strip) return;
      const metrics = readMetrics();
      const progress = scrollProgress(metrics);
      const { sections, brace, clamps } = tripodLegs(progress, metrics.viewportHeight);
      const moved = metrics.scrollTop - lastScroll;
      lastScroll = metrics.scrollTop;

      strip.toggleAttribute('data-idle', !canScroll(metrics));
      strip.style.setProperty('--camera', `${cameraTop(progress, metrics.viewportHeight)}px`);
      strip.querySelectorAll('[data-leg]').forEach((leg) => {
        const section = sections[Number(leg.getAttribute('data-leg'))];
        leg.setAttribute('d', section.path);
      });
      strip.querySelectorAll('[data-brace]').forEach((line) => line.setAttribute('d', brace));
      strip.querySelector('[data-clamps]')?.setAttribute('d', clamps);

      tiltCamera(Math.max(-MOST_TILT, Math.min(MOST_TILT, moved / 4)));
      window.clearTimeout(rest);
      rest = window.setTimeout(() => tiltCamera(0), REST_DELAY);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const pageSize = new ResizeObserver(schedule);

    draw();
    pageSize.observe(document.body);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(rest);
      pageSize.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  const startDrag = (event: PointerEvent<HTMLElement>) => {
    if (event.button !== 0) return;
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    dragStart.current = { pointer: event.clientY, scroll: window.scrollY };
    setIsDragging(true);
  };

  const drag = ({ clientY }: PointerEvent<HTMLElement>) => {
    if (!dragStart.current) return;
    const { scrollHeight, viewportHeight } = readMetrics();
    const pagePerPixel = (scrollHeight - viewportHeight) / cameraTravel(viewportHeight);
    const { pointer, scroll } = dragStart.current;
    window.scrollTo({ top: scroll + (clientY - pointer) * pagePerPixel, behavior: 'instant' });
  };

  const endDrag = () => {
    dragStart.current = null;
    setIsDragging(false);
  };

  /** Pressing above or below the camera moves one screen that way, as a normal scrollbar does. */
  const stepTowards = ({ clientY, button }: PointerEvent<HTMLElement>) => {
    const camera = cameraRef.current;
    if (!camera || button !== 0) return;
    const direction = clientY < camera.getBoundingClientRect().top ? -1 : 1;
    window.scrollBy({ top: direction * window.innerHeight * PAGE_STEP });
  };

  return {
    stripRef,
    cameraRef,
    isDragging,
    stepTowards,
    cameraHandlers: {
      onPointerDown: startDrag,
      onPointerMove: drag,
      onPointerUp: endDrag,
      onLostPointerCapture: endDrag,
    },
  };
};
