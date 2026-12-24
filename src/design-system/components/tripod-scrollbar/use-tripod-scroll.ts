import { useEffect, useRef, useState, type PointerEvent } from 'react';

import { createTrack, scrollDistance, tripodTop, type ScrollMetrics } from './scroll-travel';

const MOST_TILT = 10;
const REST_DELAY = 120;

const readMetrics = (): ScrollMetrics => ({
  scrollTop: window.scrollY,
  scrollHeight: document.documentElement.scrollHeight,
  viewportHeight: window.innerHeight,
});

const readTrack = (tripod: HTMLElement) =>
  createTrack(
    window.innerHeight,
    document.querySelector('header')?.offsetHeight ?? 0,
    tripod.offsetHeight,
  );

/** Moves the tripod straight in the DOM, so following the page never re-renders React. */
export const useTripodScroll = () => {
  const tripodRef = useRef<HTMLElement>(null);
  const dragStart = useRef<{ pointer: number; scroll: number } | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    let frame = 0;
    let rest = 0;
    let lastScroll = window.scrollY;

    const tilt = (degrees: number) =>
      tripodRef.current?.style.setProperty('--tilt', `${degrees.toFixed(1)}deg`);

    const follow = () => {
      frame = 0;
      const tripod = tripodRef.current;
      if (!tripod) return;
      const metrics = readMetrics();
      const moved = metrics.scrollTop - lastScroll;
      lastScroll = metrics.scrollTop;

      tripod.toggleAttribute('data-idle', scrollDistance(metrics) <= 1);
      tripod.style.setProperty('--top', `${tripodTop(metrics, readTrack(tripod)).toFixed(1)}px`);
      tilt(Math.max(-MOST_TILT, Math.min(MOST_TILT, moved / 6)));
      window.clearTimeout(rest);
      rest = window.setTimeout(() => tilt(0), REST_DELAY);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(follow);
    };
    const pageSize = new ResizeObserver(schedule);

    follow();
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
    event.currentTarget.setPointerCapture(event.pointerId);
    dragStart.current = { pointer: event.clientY, scroll: window.scrollY };
    setIsDragging(true);
  };

  const drag = ({ clientY, currentTarget }: PointerEvent<HTMLElement>) => {
    if (!dragStart.current) return;
    const { pointer, scroll } = dragStart.current;
    const pagePerPixel = scrollDistance(readMetrics()) / readTrack(currentTarget).length;
    window.scrollTo({ top: scroll + (clientY - pointer) * pagePerPixel, behavior: 'instant' });
  };

  const endDrag = () => {
    dragStart.current = null;
    setIsDragging(false);
  };

  return {
    tripodRef,
    isDragging,
    handlers: {
      onPointerDown: startDrag,
      onPointerMove: drag,
      onPointerUp: endDrag,
      onLostPointerCapture: endDrag,
    },
  };
};
