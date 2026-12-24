import { Outlet, ScrollRestoration } from 'react-router-dom';

import { TripodScrollbar } from '../../../design-system';

import { RouteAnnouncer } from './route-announcer';
import { SiteFooter } from './site-footer';
import { SiteHeader } from './site-header';

export const SiteLayout = () => (
  <>
    <a
      href="#content"
      className="absolute top-3 left-gutter z-30 -translate-y-20 bg-ink px-4 py-3 font-[650] text-ground focus-visible:translate-y-0"
    >
      Skip to content
    </a>
    <SiteHeader />
    <Outlet />
    <SiteFooter />
    <TripodScrollbar />
    <RouteAnnouncer />
    <ScrollRestoration />
  </>
);
