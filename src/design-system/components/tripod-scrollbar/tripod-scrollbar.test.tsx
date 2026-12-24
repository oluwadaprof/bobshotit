import { fireEvent, render } from '@testing-library/react';

import { cameraTop, scrollProgress, tripodLegs } from './tripod-geometry';
import { TripodScrollbar } from './tripod-scrollbar';

const VIEWPORT = 800;

const setPage = (scrollHeight: number) => {
  Object.defineProperty(document.documentElement, 'scrollHeight', {
    configurable: true,
    value: scrollHeight,
  });
  Object.defineProperty(window, 'innerHeight', { configurable: true, value: VIEWPORT });
};

const footSpread = (progress: number) => {
  const feet = tripodLegs(progress, VIEWPORT).sections[2].path.split('M').slice(1);
  const [left, , right] = feet.map((leg) => Number(leg.split('L')[1].split(' ')[0]));
  return right - left;
};

describe('TripodScrollbar', () => {
  beforeEach(() => {
    window.scrollTo = jest.fn();
    window.scrollBy = jest.fn();
  });

  it('stands tall at the top of the page and spreads low at the bottom', () => {
    expect(scrollProgress({ scrollTop: 1600, scrollHeight: 4000, viewportHeight: 800 })).toBe(0.5);
    expect(cameraTop(1, VIEWPORT)).toBeGreaterThan(cameraTop(0, VIEWPORT));
    expect(footSpread(1)).toBeGreaterThan(footSpread(0));
  });

  it('hides when the page fits the screen', () => {
    setPage(VIEWPORT);
    const { container } = render(<TripodScrollbar />);
    expect(container.firstChild).toHaveAttribute('data-idle');
  });

  it('scrolls the page as the camera is dragged', () => {
    setPage(4000);
    const { container } = render(<TripodScrollbar />);
    const camera = container.querySelector('.group\\/camera') as HTMLElement;

    fireEvent.pointerDown(camera, { clientY: 20, button: 0 });
    fireEvent.pointerMove(camera, { clientY: 120 });

    const [{ top }] = jest.mocked(window.scrollTo).mock.lastCall as unknown as [ScrollToOptions];
    expect(top).toBeGreaterThan(100);
    expect(window.scrollBy).not.toHaveBeenCalled();
  });
});
