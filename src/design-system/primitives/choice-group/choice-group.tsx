import { RadioGroup } from 'radix-ui';
import * as React from 'react';

import { cn } from '../../utils';

export const ChoiceGroup = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof RadioGroup.Root>
>(({ className, ...props }, ref) => (
  <RadioGroup.Root ref={ref} className={cn('grid gap-2.5', className)} {...props} />
));
ChoiceGroup.displayName = 'ChoiceGroup';

export const Choice = React.forwardRef<
  HTMLButtonElement,
  React.ComponentPropsWithoutRef<typeof RadioGroup.Item>
>(({ className, ...props }, ref) => (
  <RadioGroup.Item
    ref={ref}
    className={cn(
      'inline-flex min-h-13 cursor-pointer items-center gap-2.5 rounded-occasion px-5 font-semibold ring-2 ring-ink ring-inset motion-occasion data-[state=checked]:bg-ink data-[state=checked]:text-ground',
      className,
    )}
    {...props}
  />
));
Choice.displayName = 'Choice';
