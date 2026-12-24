import { createBrowserRouter, Navigate, type RouteObject } from 'react-router-dom';

import { ROUTES } from './constants/routes';
import { SiteLayout } from './modules/layout';

export const routes: RouteObject[] = [
  {
    element: <SiteLayout />,
    // The preloader already covers this moment.
    HydrateFallback: () => null,
    children: [
      {
        path: ROUTES.home,
        lazy: async () => ({ Component: (await import('./pages/home/home-page')).HomePage }),
      },
      {
        path: '/weddings',
        lazy: async () => ({
          Component: (await import('./pages/weddings/weddings-page')).WeddingsPage,
        }),
      },
      {
        path: '/events',
        lazy: async () => ({ Component: (await import('./pages/events/events-page')).EventsPage }),
      },
      {
        path: '/official',
        lazy: async () => ({
          Component: (await import('./pages/official/official-page')).OfficialPage,
        }),
      },
      {
        path: '/birthdays',
        lazy: async () => ({
          Component: (await import('./pages/birthdays/birthdays-page')).BirthdaysPage,
        }),
      },
      {
        path: '/parties',
        lazy: async () => ({
          Component: (await import('./pages/parties/parties-page')).PartiesPage,
        }),
      },
      {
        path: '/raves',
        lazy: async () => ({ Component: (await import('./pages/raves/raves-page')).RavesPage }),
      },
      {
        path: ROUTES.booking,
        lazy: async () => ({
          Component: (await import('./pages/booking/booking-page')).BookingPage,
        }),
      },
      {
        path: ROUTES.designSystem,
        lazy: async () => ({
          Component: (await import('./pages/design-system/design-system-page')).DesignSystemPage,
        }),
      },
      { path: '*', element: <Navigate to={ROUTES.home} replace /> },
    ],
  },
];

export const router = createBrowserRouter(routes);
