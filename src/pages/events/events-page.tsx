import { EventDesk } from '../../modules/events/components/event-desk';
import { EventHero } from '../../modules/events/components/event-hero';
import { LightWaves } from '../../modules/events/components/light-waves';
import { QuietPart } from '../../modules/events/components/quiet-part';
import { StageTiers } from '../../modules/events/components/stage-tiers';
import { OccasionPage } from '../../modules/layout';

export const EventsPage = () => (
  <OccasionPage
    occasion="events"
    invitation="What is happening, and when?"
    bookingLabel="Book your event"
  >
    <EventHero />
    <LightWaves />
    <QuietPart />
    <StageTiers />
    <EventDesk />
  </OccasionPage>
);
