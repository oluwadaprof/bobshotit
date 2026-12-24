import { Link } from 'react-router-dom';

import { CONTACT } from '../../../constants/contact';
import { OCCASION_DETAILS, OCCASIONS } from '../../../constants/occasions';
import { occasionRoute, ROUTES } from '../../../constants/routes';
import { Box, Columns, Footer, List, ListItem, Logo } from '../../../design-system';

import { MotionToggle } from './motion-toggle';

const linkClass =
  'inline-flex min-h-11 items-center underline decoration-1 underline-offset-4 hover:decoration-[3px]';

export const SiteFooter = () => (
  <Footer className="bg-night px-gutter pt-14 pb-8 text-paper [--ink:var(--color-paper)] md:pt-20 md:pb-12">
    <Columns className="grid-cols-2 gap-y-12">
      <Box className="group/logo col-span-2 max-w-65 md:col-span-5 md:max-w-none">
        <Logo />
      </Box>
      <List className="grid content-start gap-0.5 md:col-span-3 md:col-start-7">
        {OCCASIONS.map((occasion) => (
          <ListItem key={occasion}>
            <Link to={occasionRoute(occasion)} className={linkClass}>
              {OCCASION_DETAILS[occasion].name}
            </Link>
          </ListItem>
        ))}
      </List>
      <List className="grid content-start gap-0.5 md:col-span-3">
        <ListItem>
          <Link to={ROUTES.booking} className={linkClass}>
            Book a shoot
          </Link>
        </ListItem>
        <ListItem>
          <a href={CONTACT.phoneHref} className={linkClass}>
            {CONTACT.phone}
          </a>
        </ListItem>
        <ListItem>
          <MotionToggle className={`${linkClass} cursor-pointer`} />
        </ListItem>
      </List>
      <Box className="col-span-2 md:col-span-6 md:col-start-7">
        <a href={CONTACT.emailHref} className={`${linkClass} text-[16px]`}>
          {CONTACT.email}
        </a>
      </Box>
    </Columns>
  </Footer>
);
