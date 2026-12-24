import type { PhotoName } from '../../design-system';

export const WEDDING_ALT = {
  bride: 'Bride in coral beads walking in with women in gele around her',
  kiss: 'Couple in aso-oke kissing under a gold monogram',
  notes: 'Groom placing naira notes in a cap his bride holds as she bows',
  aunties: 'Bride laughing with older women, in black and white',
} as const;

interface WeddingMoment {
  photo: PhotoName;
  alt: string;
  title: string;
  line: string;
  /** Its place on the grid, and which edge its words follow. */
  className: string;
  captionClassName?: string;
}

export const WEDDING_MOMENTS: WeddingMoment[] = [
  {
    photo: 'wed-bride',
    alt: WEDDING_ALT.bride,
    title: 'She comes in',
    line: 'The room turns before the music does.',
    className: 'md:col-span-7',
  },
  {
    photo: 'wed-aunties',
    alt: WEDDING_ALT.aunties,
    title: 'The women close in',
    line: 'Laughing, crying, fixing her beads.',
    className: 'md:col-span-7 md:col-start-6',
    captionClassName: 'md:text-right',
  },
  {
    photo: 'wed-notes',
    alt: WEDDING_ALT.notes,
    title: 'He fills the cap',
    line: 'She bows. He takes his time.',
    className: 'md:col-span-7 md:col-start-2',
  },
  {
    photo: 'wed-kiss',
    alt: WEDDING_ALT.kiss,
    title: 'Then this',
    line: 'Every camera was up. They forgot.',
    className: 'md:col-span-7 md:col-start-4',
    captionClassName: 'md:text-center',
  },
];

export const WEDDING_DETAILS: { photo: PhotoName; alt: string; caption: string }[] = [
  { photo: 'd-beads', alt: 'Coral bead crown', caption: 'The crown' },
  { photo: 'd-flowers', alt: 'Pink and red flowers', caption: 'The flowers' },
  { photo: 'd-cloth', alt: 'Striped aso-oke and coral bracelets', caption: 'The aso-oke' },
  { photo: 'd-initials', alt: 'Gold letters O and A on a curtain', caption: 'Your initials' },
];
