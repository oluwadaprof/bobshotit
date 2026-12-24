import type { Occasion } from '../../../constants/occasions';
import { occasionRoute } from '../../../constants/routes';
import { Flex, Grid, PhotoCard, Section, SectionIntro } from '../../../design-system';
import { RECENT_ROWS } from '../recent-frames';

export interface RecentFramesProps {
  onPreview: (occasion: Occasion) => void;
}

export const RecentFrames = ({ onPreview }: RecentFramesProps) => (
  <Section id="frames" className="scroll-mt-4 px-gutter py-18 md:py-30">
    <SectionIntro title="Recent frames" className="mb-8 md:mb-14">
      Every frame opens the page for its occasion.
    </SectionIntro>
    <Grid className="gap-6 md:gap-12">
      {RECENT_ROWS.map((row) => (
        <Flex key={row[0].photo} className="flex-wrap gap-x-grid gap-y-6">
          {row.map(({ photo, occasion, ...frame }) => (
            <PhotoCard
              key={photo}
              name={photo}
              occasion={occasion}
              to={occasionRoute(occasion)}
              sizes="(min-width: 768px) 40vw, 90vw"
              onMouseEnter={() => onPreview(occasion)}
              onFocus={() => onPreview(occasion)}
              className="min-w-0 flex-[calc(var(--ratio)*10)_1_calc(var(--ratio)*130px)] md:basis-0"
              {...frame}
            />
          ))}
        </Flex>
      ))}
    </Grid>
  </Section>
);
