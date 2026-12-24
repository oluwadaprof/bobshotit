import type { ReactNode } from 'react';

import { Columns, Heading, Text } from '../../primitives';
import { cn } from '../../utils';

export interface SectionIntroProps {
  title: string;
  children: ReactNode;
  className?: string;
}

/** A section's title on the left of the grid and a short line on the right, sharing a baseline. */
export const SectionIntro = ({ title, children, className }: SectionIntroProps) => (
  <Columns className={cn('items-end', className)}>
    <Heading as="h2" className="md:col-span-7">
      {title}
    </Heading>
    <Text className="md:col-span-4 md:col-start-9">{children}</Text>
  </Columns>
);
