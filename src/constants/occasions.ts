import type { PhotoName } from './photo-manifest';

export const OCCASIONS = [
  'weddings',
  'events',
  'official',
  'birthdays',
  'parties',
  'raves',
] as const;

export type Occasion = (typeof OCCASIONS)[number];

interface OccasionDetails {
  name: string;
  line: string;
  /** The photo inside the lens, and what it was. */
  photo: PhotoName;
  credit: string;
}

export const OCCASION_DETAILS: Record<Occasion, OccasionDetails> = {
  weddings: {
    name: 'Weddings',
    line: 'Slow, close and quiet. The whole day, in the order it happened.',
    photo: 'wed-kiss',
    credit: 'Traditional wedding',
  },
  events: {
    name: 'Events',
    line: 'Music, worship, movement. The hands as much as the stage.',
    photo: 'conductor',
    credit: 'Completion Perfection, 70th Annual Convention',
  },
  official: {
    name: 'Official',
    line: 'Conventions, launches, speeches. Clean frames, every name readable.',
    photo: 'peak-front',
    credit: 'Back to school with Peak',
  },
  birthdays: {
    name: 'Birthdays',
    line: 'The cake, the candles, everyone you like in one room.',
    photo: 'bday-smile',
    credit: 'Studio birthday shoot',
  },
  parties: {
    name: 'Parties',
    line: 'Loud colour, close range, nobody posing.',
    photo: 'party-shrug',
    credit: 'Pool Therapy 2.0',
  },
  raves: {
    name: 'Raves',
    line: 'Dark room, fast hands, one light.',
    photo: 'party-dance',
    credit: 'Pool Therapy 2.0',
  },
};

export const nextOccasion = (occasion: Occasion): Occasion =>
  OCCASIONS[(OCCASIONS.indexOf(occasion) + 1) % OCCASIONS.length];
