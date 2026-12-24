import type { Occasion } from './occasions';

export const ROUTES = {
  home: '/',
  booking: '/book',
  designSystem: '/design-system',
} as const;

export const occasionRoute = (occasion: Occasion) => `/${occasion}`;
