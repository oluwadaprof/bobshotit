import { OCCASION_DETAILS } from '../../../constants/occasions';
import { Box, Heading, LensHero, List, ListItem, Span, Text } from '../../../design-system';
import { BookButton } from '../../layout';
import { EVENT_JOBS } from '../event-photos';

import { SoundBars } from './sound-bars';

export const EventHero = () => (
  <LensHero
    occasion="events"
    spotClassName="top-24 left-[max(6vw,calc(50vw-220px))] w-[min(88vw,440px)] md:top-26 md:right-[3vw] md:left-auto md:w-[min(46vw,680px)]"
    className="pb-32 md:min-h-[max(calc(min(46vw,680px)+240px),820px)]"
  >
    <Box className="px-gutter pt-[min(96vw,470px)] md:w-[52%] md:pt-[clamp(40px,9vw,130px)]">
      <Heading as="h1" size="hero" className="text-[clamp(68px,11.5vw,176px)]">
        Events
      </Heading>
      <Text size="lead" className="mt-5">
        {OCCASION_DETAILS.events.line}
      </Text>
      <List className="mt-7 max-w-130 border-t border-ink md:mt-11">
        {EVENT_JOBS.map(({ title, kind }) => (
          <ListItem
            key={title}
            className="grid border-b border-ink py-3 lg:grid-cols-[1fr_auto] lg:gap-4"
          >
            <Span className="font-semibold">{title}</Span>
            <Span>{kind}</Span>
          </ListItem>
        ))}
      </List>
      <BookButton className="mt-8">Book your event</BookButton>
    </Box>
    <SoundBars />
  </LensHero>
);
