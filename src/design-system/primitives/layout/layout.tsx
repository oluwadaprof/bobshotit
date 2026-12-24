import * as React from 'react';

import { cn } from '../../utils';

type HtmlTag =
  | 'article'
  | 'aside'
  | 'div'
  | 'figcaption'
  | 'figure'
  | 'footer'
  | 'header'
  | 'li'
  | 'main'
  | 'nav'
  | 'section'
  | 'ul';

const createBox = (tag: HtmlTag, displayName: string, baseClass = '') => {
  const Component = React.forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement>>(
    ({ className, ...props }, ref) =>
      React.createElement(tag, { ref, className: cn(baseClass, className) || undefined, ...props }),
  );
  Component.displayName = displayName;
  return Component;
};

export const Box = createBox('div', 'Box');
export const Flex = createBox('div', 'Flex', 'flex');
export const HStack = createBox('div', 'HStack', 'flex items-center gap-3');
export const VStack = createBox('div', 'VStack', 'flex flex-col items-start gap-2');
export const Stack = createBox('div', 'Stack', 'flex flex-col gap-2');
export const Center = createBox('div', 'Center', 'flex items-center justify-center');
export const Grid = createBox('div', 'Grid', 'grid');

/** The site grid: one column on phones, twelve from tablet up. */
export const Columns = createBox('div', 'Columns', 'grid grid-cols-1 gap-grid md:grid-cols-12');

export const Section = createBox('section', 'Section');
export const Header = createBox('header', 'Header');
export const Footer = createBox('footer', 'Footer');
export const Main = createBox('main', 'Main');
export const Nav = createBox('nav', 'Nav');
export const Aside = createBox('aside', 'Aside');
export const Article = createBox('article', 'Article');
export const Figure = createBox('figure', 'Figure');
export const FigureCaption = createBox('figcaption', 'FigureCaption');
export const List = createBox('ul', 'List', 'list-none');
export const ListItem = createBox('li', 'ListItem');
