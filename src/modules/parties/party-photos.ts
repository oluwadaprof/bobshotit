import type { PhotoName } from '../../design-system';

export const PARTY_CALLS = ['Pool Therapy 2.0', 'Water guns out', 'Bring a towel', 'Next song'];

export interface StickerDetails {
  photo: PhotoName;
  alt: string;
  left: string;
  top: string;
  size: number;
  tilt: number;
}

export const STICKERS: StickerDetails[] = [
  {
    photo: 's-face',
    alt: 'Face in red-tinted sunglasses',
    left: '6%',
    top: '10%',
    size: 250,
    tilt: -8,
  },
  {
    photo: 's-gun',
    alt: 'Yellow and green water gun',
    left: '31%',
    top: '44%',
    size: 290,
    tilt: 10,
  },
  {
    photo: 's-hand',
    alt: 'Open hand with a gold bracelet',
    left: '25%',
    top: '4%',
    size: 190,
    tilt: 14,
  },
  {
    photo: 's-shades',
    alt: 'Side view, dancing in sunglasses',
    left: '56%',
    top: '8%',
    size: 270,
    tilt: -5,
  },
  { photo: 's-watch', alt: 'Fist and gold watch', left: '78%', top: '40%', size: 230, tilt: 9 },
];

export const FILM_STRIPS: PhotoName[][] = [
  ['party-shrug', 's-hand', 'party-dance', 's-face', 's-gun'],
  ['s-shades', 'party-dance', 's-watch', 'party-shrug', 's-gun'],
];
