import { useState } from 'react';

import { Box, Input, Label, Marquee, Photo, Section, Span } from '../../../design-system';

const LONGEST_NAME = 24;

export const NameBanner = () => {
  const [name, setName] = useState('');

  return (
    <Section className="overflow-hidden py-18 md:pt-32 md:pb-30">
      <Box className="grid gap-2 px-gutter">
        <Label htmlFor="birthday-name" className="text-[clamp(24px,2.2vw,32px)]">
          Whose day is it?
        </Label>
        <Input
          id="birthday-name"
          maxLength={LONGEST_NAME}
          autoComplete="off"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="h-16 max-w-160 border-b-4 text-[clamp(28px,3vw,44px)] font-[650] focus-visible:border-b-8"
        />
      </Box>
      <Marquee
        className="mt-9 md:mt-16"
        runClassName="gap-10 py-[0.12em] pr-10 text-[clamp(64px,10.4vw,160px)] leading-none tracking-[-0.035em] whitespace-nowrap voice"
      >
        <Span>Happy birthday, {name.trim() || 'you'}</Span>
        <Span className="block aspect-square w-[0.95em] overflow-hidden clip-shape">
          <Photo name="bday-face" alt="" sizes="160px" />
        </Span>
      </Marquee>
    </Section>
  );
};
