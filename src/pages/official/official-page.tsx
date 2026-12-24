import { OccasionPage } from '../../modules/layout';
import { BrandEvent } from '../../modules/official/components/brand-event';
import { Conference } from '../../modules/official/components/conference';
import { JobRecord } from '../../modules/official/components/job-record';
import { OfficialHero } from '../../modules/official/components/official-hero';
import { ProductShoots } from '../../modules/official/components/product-shoots';
import { StudioPortraits } from '../../modules/official/components/studio-portraits';

export const OfficialPage = () => (
  <OccasionPage
    occasion="official"
    invitation="Send the date and the run sheet"
    bookingLabel="Book for your brand"
  >
    <OfficialHero />
    <JobRecord />
    <Conference />
    <ProductShoots />
    <BrandEvent />
    <StudioPortraits />
  </OccasionPage>
);
