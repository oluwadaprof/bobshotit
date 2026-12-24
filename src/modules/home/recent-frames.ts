import type { Occasion } from '../../constants/occasions';
import type { PhotoName } from '../../design-system';

interface RecentFrame {
  photo: PhotoName;
  ratio: number;
  alt: string;
  occasion: Occasion;
  title: string;
  caption: string;
}

/** Each row fills the width, so its photos share one height. */
export const RECENT_ROWS: RecentFrame[][] = [
  [
    {
      photo: 'wed-bride',
      ratio: 1.497,
      alt: 'Bride in coral beads with women in gele around her',
      occasion: 'weddings',
      title: 'The bride arrives',
      caption: 'Wedding',
    },
    {
      photo: 'bday-smile',
      ratio: 0.8,
      alt: 'Smiling woman holding a pink Birthday Girl sign',
      occasion: 'birthdays',
      title: 'Birthday girl',
      caption: 'Birthday',
    },
    {
      photo: 'party-shrug',
      ratio: 1.333,
      alt: 'Woman in sunglasses and a turquoise top, hands open, at a red-lit party',
      occasion: 'parties',
      title: 'Pool Therapy 2.0',
      caption: 'Party',
    },
  ],
  [
    {
      photo: 'bf-listen',
      ratio: 1.333,
      alt: 'Man in glasses with his hand to his chin, listening',
      occasion: 'official',
      title: 'Blockfest Africa',
      caption: 'Conference',
    },
    {
      photo: 'studio-gele',
      ratio: 0.703,
      alt: 'Woman in a blue gele and hoop earrings, eyes closed, against a red sunburst',
      occasion: 'official',
      title: 'Blue gele',
      caption: 'Studio portrait',
    },
    {
      photo: 'conductor',
      ratio: 1.25,
      alt: 'Conductor in white with a baton at a music stand',
      occasion: 'events',
      title: 'Completion Perfection',
      caption: '70th Annual Convention, day six',
    },
  ],
  [
    {
      photo: 'speaker-reach',
      ratio: 0.797,
      alt: 'Speaker reaching out over flowers, in black and white',
      occasion: 'official',
      title: 'Breaking New Grounds',
      caption: '71st Annual Convention',
    },
    {
      photo: 'wed-kiss',
      ratio: 1.497,
      alt: 'Couple in aso-oke kissing under a gold monogram',
      occasion: 'weddings',
      title: 'The kiss',
      caption: 'Wedding',
    },
    {
      photo: 'peak-smile',
      ratio: 0.75,
      alt: 'Host in a blue Peak cap smiling with a microphone',
      occasion: 'official',
      title: 'Back to school with Peak',
      caption: 'Brand event',
    },
  ],
  [
    {
      photo: 'lw-raise',
      ratio: 0.839,
      alt: 'Raised hand in a striped cuff',
      occasion: 'events',
      title: 'Light Waves',
      caption: 'Worship night',
    },
    {
      photo: 'studio-pocari',
      ratio: 0.784,
      alt: 'Smiling woman in blue lace under a fringed umbrella, holding out a Pocari Sweat can',
      occasion: 'official',
      title: 'Pocari Sweat',
      caption: 'Product shoot',
    },
    {
      photo: 'party-dance',
      ratio: 1.333,
      alt: 'Woman in braids and sunglasses dancing beside a water gun',
      occasion: 'raves',
      title: 'Pool Therapy 2.0',
      caption: 'After dark',
    },
    {
      photo: 'podium',
      ratio: 0.8,
      alt: 'Woman in a black hat speaking at a glass podium',
      occasion: 'official',
      title: 'At the podium',
      caption: 'Speech',
    },
  ],
];
