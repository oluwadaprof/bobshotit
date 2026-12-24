import { OccasionPage } from '../../modules/layout';
import { WeddingDetails } from '../../modules/weddings/components/wedding-details';
import { WeddingHero } from '../../modules/weddings/components/wedding-hero';
import { WeddingLoupe } from '../../modules/weddings/components/wedding-loupe';
import { WeddingSentence } from '../../modules/weddings/components/wedding-sentence';
import { WeddingWalk } from '../../modules/weddings/components/wedding-walk';

export const WeddingsPage = () => (
  <OccasionPage
    occasion="weddings"
    invitation="Tell Bob your date"
    bookingLabel="Book your wedding"
  >
    <WeddingHero />
    <WeddingSentence />
    <WeddingWalk />
    <WeddingLoupe />
    <WeddingDetails />
  </OccasionPage>
);
