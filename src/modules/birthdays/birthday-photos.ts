import type { PhotoName } from '../../design-system';

const SMILING = 'Smiling woman in black holding a pink Birthday Girl sign';
const LAUGHING = 'Woman covering a laugh with her hand, holding a Birthday Girl sign';

export const BIRTHDAY_PAIR: {
  photo: PhotoName;
  alt: string;
  caption: string;
  focus: string;
}[] = [
  {
    photo: 'bday-smile',
    alt: SMILING,
    caption: 'The one for the invite',
    focus: 'object-[50%_30%]',
  },
  {
    photo: 'bday-laugh',
    alt: LAUGHING,
    caption: 'The one in between',
    focus: 'object-[50%_36%]',
  },
];

export const BIRTHDAY_PRINTS: { photo: PhotoName; alt: string; caption: string }[] = [
  { photo: 'bday-smile', alt: SMILING, caption: 'Birthday girl' },
  { photo: 'bday-laugh', alt: LAUGHING, caption: 'Caught laughing' },
  { photo: 'bday-face', alt: 'Close view of her laughing behind her hand', caption: 'Closer' },
];
