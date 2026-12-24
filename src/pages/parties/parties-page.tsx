import { OccasionPage } from '../../modules/layout';
import { FilmStrips } from '../../modules/parties/components/film-strips';
import { PartyHero } from '../../modules/parties/components/party-hero';
import { PoolTherapy } from '../../modules/parties/components/pool-therapy';
import { StickerWall } from '../../modules/parties/components/sticker-wall';

export const PartiesPage = () => (
  <OccasionPage
    occasion="parties"
    invitation="Bring a towel. Bob has the camera."
    bookingLabel="Book your party"
  >
    <PartyHero />
    <PoolTherapy />
    <StickerWall />
    <FilmStrips />
  </OccasionPage>
);
