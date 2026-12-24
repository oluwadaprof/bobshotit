import { fireEvent, render } from '@testing-library/react';

import { createTrack, tripodTop } from './scroll-travel';
import { TripodScrollbar } from './tripod-scrollbar';

const VIEWPORT = 800;

const setPage = (scrollHeight: number) => {
  Object.defineProperty(document.documentElement, 'scrollHeight', {
    configurable: true,
    value: scrollHeight,
  });
  Object.defineProperty(window, 'innerHeight', { configurable: true, value: VIEWPORT });
};

describe('TripodScrollbar', () => {
  beforeEach(() => {
    window.scrollTo = jest.fn();
  });

  it('starts below the header and stops above the floor', () => {
    const track = createTrack(VIEWPORT, 108, 130);
    const page = { scrollHeight: 4000, viewportHeight: VIEWPORT };

    expect(tripodTop({ ...page, scrollTop: 0 }, track)).toBeGreaterThan(108);
    expect(tripodTop({ ...page, scrollTop: 3200 }, track) + 130).toBeLessThan(VIEWPORT);
  });

  it('hides when the page fits the screen', () => {
    setPage(VIEWPORT);
    const { container } = render(<TripodScrollbar />);
    expect(container.firstChild).toHaveAttribute('data-idle');
  });

  it('scrolls the page as it is dragged', () => {
    setPage(4000);
    const { container } = render(<TripodScrollbar />);
    const tripod = container.firstChild as HTMLElement;

    fireEvent.pointerDown(tripod, { clientY: 120, button: 0 });
    fireEvent.pointerMove(tripod, { clientY: 220 });

    const [{ top }] = jest.mocked(window.scrollTo).mock.lastCall as unknown as [ScrollToOptions];
    expect(top).toBeGreaterThan(100);
  });
});
