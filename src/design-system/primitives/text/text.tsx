import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import { cn } from '../../utils';

const headingVariants = cva('voice text-balance', {
  variants: {
    size: {
      hero: 'leading-[0.95] tracking-[-0.03em]',
      poster: 'text-poster tracking-[-0.03em]',
      title: 'text-title tracking-[-0.02em]',
      subtitle: 'text-subtitle',
    },
  },
  defaultVariants: { size: 'title' },
});

export type HeadingProps = React.HTMLAttributes<HTMLHeadingElement> &
  VariantProps<typeof headingVariants> & { as: 'h1' | 'h2' | 'h3' };

export const Heading = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ as: Tag, size, className, children, ...props }, ref) => (
    <Tag ref={ref} className={cn(headingVariants({ size }), className)} {...props}>
      {children}
    </Tag>
  ),
);
Heading.displayName = 'Heading';

const textVariants = cva('', {
  variants: {
    size: {
      note: 'text-note',
      body: 'text-body',
      lead: 'max-w-[30em] text-lead text-balance',
    },
  },
  defaultVariants: { size: 'body' },
});

export type TextProps = React.HTMLAttributes<HTMLParagraphElement> &
  VariantProps<typeof textVariants>;

export const Text = React.forwardRef<HTMLParagraphElement, TextProps>(
  ({ size, className, ...props }, ref) => (
    <p ref={ref} className={cn(textVariants({ size }), className)} {...props} />
  ),
);
Text.displayName = 'Text';

export const Span = React.forwardRef<HTMLSpanElement, React.HTMLAttributes<HTMLSpanElement>>(
  ({ className, ...props }, ref) => (
    <span ref={ref} className={cn(className) || undefined} {...props} />
  ),
);
Span.displayName = 'Span';
