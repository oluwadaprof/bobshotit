import { cva, type VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';
import * as React from 'react';

import { cn } from '../../utils';
import { Shape } from '../shape';

const buttonVariants = cva(
  'group/button inline-flex cursor-pointer items-center justify-center gap-3.5 rounded-occasion text-[17px] leading-none font-[650] no-underline motion-occasion disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        solid: 'bg-ink text-ground',
        outline: 'text-ink ring-2 ring-ink ring-inset',
        plain: '',
      },
      size: {
        default: 'min-h-13 px-6.5',
        compact: 'min-h-11.5 px-5 md:min-h-13 md:px-6.5',
        icon: 'size-11 rounded-full',
      },
    },
    defaultVariants: { variant: 'solid', size: 'default' },
  },
);

type AccessibleName = { 'aria-label': string } | { 'aria-labelledby': string };

/** An icon button has no visible text, so its type insists on a name. */
export type ButtonProps = Omit<React.ComponentPropsWithoutRef<'button'>, 'aria-label'> & {
  variant?: VariantProps<typeof buttonVariants>['variant'];
  asChild?: boolean;
} & ({ size?: 'default' | 'compact'; 'aria-label'?: string } | ({ size: 'icon' } & AccessibleName));

const ButtonMark = () => (
  <Shape className="w-4 scale-60 clip-frame group-hover/button:scale-150 group-hover/button:clip-shape group-focus-visible/button:scale-150 group-focus-visible/button:clip-shape" />
);

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant = 'solid', size = 'default', asChild = false, type, children, ...props },
    ref,
  ) => {
    const Comp = asChild ? Slot.Root : 'button';
    const hasMark = size !== 'icon' && variant !== 'plain';

    return (
      <Comp
        ref={ref}
        type={asChild ? undefined : (type ?? 'button')}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      >
        <Slot.Slottable>{children}</Slot.Slottable>
        {hasMark && <ButtonMark />}
      </Comp>
    );
  },
);
Button.displayName = 'Button';
