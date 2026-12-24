import type { PhotoName } from '../../design-system';

export const EVENT_JOBS = [
  { title: 'Light Waves', kind: 'Worship night' },
  { title: 'Completion Perfection', kind: '70th Annual Convention' },
  { title: 'Breaking New Grounds', kind: '71st Annual Convention' },
] as const;

export const LIGHT_WAVES: { photo: PhotoName; alt: string }[] = [
  { photo: 'lw-bass', alt: 'Hand on a bass guitar' },
  { photo: 'lw-raise', alt: 'Raised hand' },
  { photo: 'lw-maraca', alt: 'Hand with a maraca' },
  { photo: 'lw-arms', alt: 'Crossed arms, black and white' },
  { photo: 'lw-sing', alt: 'Someone singing' },
  { photo: 'lw-clasp', alt: 'Clasped hands, black and white' },
  { photo: 'lw-hands', alt: 'Hands folded, bracelets on both wrists' },
  { photo: 'lw-head', alt: 'Bass guitar headstock' },
  { photo: 'lw-keys', alt: 'Hands on a keyboard' },
];
