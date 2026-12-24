import { fireEvent, render, screen } from '@testing-library/react';

import { StickerWall } from '../components/sticker-wall';

describe('StickerWall', () => {
  it('moves a sticker with the arrow keys', () => {
    render(<StickerWall />);
    const sticker = screen.getByRole('button', { name: /water gun/ });
    // jsdom has no layout, so the wall it sits on is given here.
    Object.defineProperty(sticker, 'offsetParent', {
      value: { offsetWidth: 500, offsetHeight: 500 },
    });

    fireEvent.keyDown(sticker, { key: 'ArrowRight' });

    expect(sticker.style.getPropertyValue('--left')).toBe('24px');
  });
});
