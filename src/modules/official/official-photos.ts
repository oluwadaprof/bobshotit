import type { PhotoName } from '../../design-system';

interface OfficialJob {
  photo: PhotoName;
  alt: string;
  title: string;
  kind: string;
}

export const OFFICIAL_JOBS: OfficialJob[] = [
  {
    photo: 'peak-front',
    alt: 'Host in a blue Peak cap speaking into a microphone',
    title: 'Back to school with Peak',
    kind: 'Brand event',
  },
  {
    photo: 'bf-camera',
    alt: 'Man in a blue suit looking straight at the camera between two people',
    title: 'Blockfest Africa',
    kind: 'Conference',
  },
  {
    photo: 'studio-pocari',
    alt: 'Smiling woman in blue lace under a fringed umbrella, holding out a Pocari Sweat can',
    title: 'Pocari Sweat',
    kind: 'Product shoot',
  },
  {
    photo: 'speaker-reach',
    alt: 'Speaker reaching out over flowers',
    title: 'Breaking New Grounds',
    kind: '71st Annual Convention',
  },
  {
    photo: 'pop-open',
    alt: 'Woman with curly hair opening a yellow popcorn bag',
    title: 'So Yummy caramel popcorn',
    kind: 'Product shoot',
  },
  {
    photo: 'podium',
    alt: 'Woman in a black hat at a glass podium',
    title: 'At the podium',
    kind: 'Speech',
  },
  {
    photo: 'studio-lean',
    alt: 'Woman in a blue gele and black dress leaning on a white box',
    title: 'Studio portraits',
    kind: 'Portrait',
  },
];

export const OFFICIAL_SECTIONS: { id: string; photo: PhotoName; title: string }[] = [
  { id: 'conferences', photo: 'bf-floor', title: 'Conferences' },
  { id: 'products', photo: 'studio-pocari', title: 'Product shoots' },
  { id: 'brands', photo: 'peak-smile', title: 'Brand events' },
  { id: 'portraits', photo: 'studio-gele', title: 'Portraits' },
];

export const POPCORN_PANELS: {
  photo: PhotoName;
  alt: string;
  cut: string;
  focus: string;
}[] = [
  {
    photo: 'pop-open',
    alt: 'Woman with curly hair opening a popcorn bag, smiling',
    cut: 'md:[clip-path:polygon(0_0,100%_0,calc(100%-5vw)_100%,0_100%)]',
    focus: 'object-[50%_40%]',
  },
  {
    photo: 'pop-pour',
    alt: 'Woman tipping popcorn into her mouth from above',
    cut: 'md:[clip-path:polygon(5vw_0,calc(100%-5vw)_0,100%_100%,0_100%)]',
    focus: 'object-[62%_30%]',
  },
  {
    photo: 'pop-catch',
    alt: 'Close view of popcorn falling into her mouth',
    cut: 'md:[clip-path:polygon(0_0,100%_0,calc(100%-5vw)_100%,5vw_100%)]',
    focus: 'object-[60%_40%]',
  },
  {
    photo: 'pop-laugh',
    alt: 'Woman laughing with a mouthful of popcorn',
    cut: 'md:[clip-path:polygon(5vw_0,100%_0,100%_100%,0_100%)]',
    focus: 'object-[40%_40%]',
  },
];

export const PEAK_PHOTOS: { photo: PhotoName; alt: string }[] = [
  { photo: 'peak-point', alt: 'Host raising a hand beside sunflowers and a Peak banner' },
  { photo: 'peak-front', alt: 'Host speaking to the room' },
  { photo: 'peak-smile', alt: 'Host smiling to one side' },
  { photo: 'peak-screen', alt: 'Host reading from a programme in front of a large screen' },
];

export const STUDIO_LIGHTS: { photo: PhotoName; alt: string; name: string }[] = [
  {
    photo: 'studio-red',
    alt: 'Woman with short braids in a red strapless top and gold chain, in deep red light',
    name: 'Red light',
  },
  {
    photo: 'studio-glow',
    alt: 'Close portrait of a woman with short braids and a gold chain, in pink and yellow light',
    name: 'Pink and gold',
  },
];
