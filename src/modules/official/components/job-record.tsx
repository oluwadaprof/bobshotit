import { useState } from 'react';

import {
  Box,
  Button,
  cn,
  Columns,
  Heading,
  List,
  ListItem,
  Photo,
  Section,
  Span,
} from '../../../design-system';
import { OFFICIAL_JOBS } from '../official-photos';

export const JobRecord = () => {
  const [current, setCurrent] = useState(0);

  return (
    <Section className="px-gutter py-18 md:py-30">
      <Columns className="items-start">
        <Heading as="h2" className="mb-6 md:col-span-12 md:mb-10">
          On record
        </Heading>
        <Box className="relative aspect-[4/5] md:order-2 md:col-span-5 md:col-start-8 lg:sticky lg:top-8">
          {OFFICIAL_JOBS.map(({ photo, alt }, index) => (
            <Box
              key={photo}
              aria-hidden={index !== current}
              className={cn(
                'absolute inset-0 [clip-path:inset(0_100%_0_0)] motion-occasion',
                index === current && 'z-10 [clip-path:inset(0)]',
              )}
            >
              <Photo name={photo} alt={alt} sizes="(min-width: 768px) 41vw, 92vw" />
            </Box>
          ))}
        </Box>
        <List className="border-t-2 border-ink md:col-span-7 md:row-start-2">
          {OFFICIAL_JOBS.map(({ title, kind }, index) => {
            const show = () => setCurrent(index);
            return (
              <ListItem key={title}>
                <Button
                  variant="plain"
                  aria-pressed={index === current}
                  onClick={show}
                  onFocus={show}
                  onMouseEnter={show}
                  className="grid min-h-21 w-full grid-cols-1 content-center items-center justify-stretch gap-x-grid px-0 gap-y-1 rounded-none border-b border-ink text-left text-body leading-[1.3] font-normal focus-visible:-outline-offset-2 focus-visible:outline-accent aria-pressed:bg-ink aria-pressed:px-5 aria-pressed:text-ground lg:min-h-24 lg:grid-cols-[4fr_3fr]"
                >
                  <Span className="text-subtitle voice">{title}</Span>
                  <Span>{kind}</Span>
                </Button>
              </ListItem>
            );
          })}
        </List>
      </Columns>
    </Section>
  );
};
