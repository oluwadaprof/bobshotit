import '@testing-library/jest-dom';
import { TextDecoder, TextEncoder } from 'node:util';

// jsdom lacks these, and react-router and Radix need them as soon as they load.
if (typeof globalThis.TextEncoder === 'undefined') {
  Object.assign(globalThis, { TextEncoder, TextDecoder });
}

// Server tests run in Node, which has no window to patch.
if (typeof window !== 'undefined') {
  class ObserverStub {
    observe = () => undefined;
    unobserve = () => undefined;
    disconnect = () => undefined;
  }

  // jsdom has no PointerEvent; a mouse event carries every field the site reads.
  class PointerEventStub extends MouseEvent {
    pointerId = 1;
  }

  Object.assign(window, {
    ResizeObserver: ObserverStub,
    IntersectionObserver: ObserverStub,
    PointerEvent: PointerEventStub,
  });

  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
    }),
  });

  Object.assign(window.Element.prototype, {
    hasPointerCapture: () => false,
    setPointerCapture: () => undefined,
    releasePointerCapture: () => undefined,
    scrollIntoView: () => undefined,
  });
}
