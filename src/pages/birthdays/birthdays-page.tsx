import { AgeBalloons } from '../../modules/birthdays/components/age-balloons';
import { BirthdayHero } from '../../modules/birthdays/components/birthday-hero';
import { BirthdayPair } from '../../modules/birthdays/components/birthday-pair';
import { NameBanner } from '../../modules/birthdays/components/name-banner';
import { PrintPile } from '../../modules/birthdays/components/print-pile';
import { OccasionPage } from '../../modules/layout';

export const BirthdaysPage = () => (
  <OccasionPage occasion="birthdays" invitation="Save Bob a slice" bookingLabel="Book the day">
    <BirthdayHero />
    <AgeBalloons />
    <BirthdayPair />
    <NameBanner />
    <PrintPile />
  </OccasionPage>
);
