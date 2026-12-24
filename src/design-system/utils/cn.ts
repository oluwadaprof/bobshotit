import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const mergeClasses = extendTailwindMerge<'silhouette'>({
  extend: {
    theme: {
      text: ['note', 'body', 'lead', 'subtitle', 'contact', 'title', 'poster'],
      radius: ['occasion'],
      spacing: ['gutter', 'grid', 'header'],
    },
    classGroups: { silhouette: ['clip-shape', 'clip-frame'] },
  },
});

export const cn = (...inputs: ClassValue[]): string => mergeClasses(clsx(inputs));
