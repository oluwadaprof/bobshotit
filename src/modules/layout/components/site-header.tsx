import { Link, useLocation } from 'react-router-dom';

import { ROUTES } from '../../../constants/routes';
import { Button, Header, Logo, Nav } from '../../../design-system';

export const SiteHeader = () => {
  const { pathname } = useLocation();
  const isHome = pathname === ROUTES.home;

  return (
    <Header className="relative z-10 flex h-header items-center justify-between gap-6 px-gutter">
      <Link
        to={ROUTES.home}
        aria-label="Bob Shotit, home"
        className="group/logo block w-24 text-inherit md:w-31"
      >
        <Logo />
      </Link>
      <Nav aria-label="Main" className="flex items-center gap-8 font-[550]">
        <Link
          to={isHome ? '#frames' : ROUTES.home}
          className="hidden min-h-11 items-center underline decoration-1 underline-offset-4 hover:decoration-[3px] md:inline-flex"
        >
          {isHome ? 'Recent frames' : 'All occasions'}
        </Link>
        <Button asChild size="compact">
          <Link to={ROUTES.booking}>Book a shoot</Link>
        </Button>
      </Nav>
    </Header>
  );
};
