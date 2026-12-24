import { Link } from 'react-router-dom';

import { ROUTES } from '../../../constants/routes';
import { Button } from '../../../design-system';

export interface BookButtonProps {
  children: string;
  className?: string;
}

export const BookButton = ({ children, className }: BookButtonProps) => (
  <Button asChild className={className}>
    <Link to={ROUTES.booking}>{children}</Link>
  </Button>
);
