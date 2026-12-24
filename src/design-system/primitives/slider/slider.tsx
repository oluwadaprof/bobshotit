import * as React from 'react';

import { cn } from '../../utils';

export type SliderProps = Omit<
  React.ComponentPropsWithoutRef<'input'>,
  'type' | 'value' | 'onChange'
> & {
  value: number;
  onValueChange: (value: number) => void;
};

/** A native range input, so touch, keyboard and screen readers work, wearing the occasion's shape. */
export const Slider = React.forwardRef<HTMLInputElement, SliderProps>(
  ({ className, value, onValueChange, ...props }, ref) => (
    <input
      ref={ref}
      type="range"
      value={value}
      onChange={(event) => onValueChange(Number(event.target.value))}
      className={cn('w-full range-shape', className)}
      {...props}
    />
  ),
);
Slider.displayName = 'Slider';
