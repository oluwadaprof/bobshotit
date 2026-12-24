import type { PhotoName } from '../../design-system';

interface BirthdayPhoto {
  photo: PhotoName;
  alt: string;
  caption: string;
}

const SMILING = 'Smiling woman in black holding a pink Birthday Girl sign';
const LAUGHING = 'Woman covering a laugh with her hand, holding a Birthday Girl sign';
const BROWN = 'Smiling man in a deep brown shirt, tie and trousers, seated with his hands clasped';
const WHITE =
  'Smiling man in a white shirt, checked tie and grey trousers, sitting on a wooden stool';

export const BIRTHDAY_PAIR: (BirthdayPhoto & { focus: string })[] = [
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

export const BIRTHDAY_LOOKS = {
  brown: { photo: 'portrait', alt: BROWN, caption: 'One colour, collar to cuff' },
  white: { photo: 'portrait-white', alt: WHITE, caption: 'White shirt, checked tie, best boots' },
} satisfies Record<string, BirthdayPhoto>;

/** The photos inside the big number, one for each step, placed so the face fills a numeral. */
export const AGE_PHOTOS: { photo: PhotoName; focus: string }[] = [
  { photo: 'bday-smile', focus: 'object-[50%_22%] -translate-x-1/5 scale-145' },
  { photo: 'portrait', focus: 'object-[50%_5%] -translate-x-1/5 scale-145' },
  { photo: 'bday-laugh', focus: 'object-[50%_27%] -translate-x-1/5 scale-145' },
  { photo: 'bday-face', focus: 'object-[50%_30%]' },
];

export const BIRTHDAY_PRINTS: BirthdayPhoto[] = [
  { photo: 'bday-smile', alt: SMILING, caption: 'Birthday girl' },
  { photo: 'portrait', alt: BROWN, caption: 'All in brown' },
  { photo: 'bday-laugh', alt: LAUGHING, caption: 'Caught laughing' },
  { photo: 'portrait-white', alt: WHITE, caption: 'Best shirt on' },
  { photo: 'bday-face', alt: 'Close view of her laughing behind her hand', caption: 'Closer' },
];
