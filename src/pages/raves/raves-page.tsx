import { OccasionPage } from '../../modules/layout';
import { CutStrips } from '../../modules/raves/components/cut-strips';
import { FlashShot } from '../../modules/raves/components/flash-shot';
import { LongShutter } from '../../modules/raves/components/long-shutter';
import { RaveEnding } from '../../modules/raves/components/rave-ending';
import { RaveHero } from '../../modules/raves/components/rave-hero';

export const RavesPage = () => (
  <OccasionPage occasion="raves" invitation="Doors at what time?" bookingLabel="Book your rave">
    <RaveHero />
    <CutStrips />
    <FlashShot />
    <LongShutter />
    <RaveEnding />
  </OccasionPage>
);
