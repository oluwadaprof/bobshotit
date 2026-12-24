import { useState } from 'react';

import { OCCASION_DETAILS } from '../../../constants/occasions';
import { Box, Heading, Label, LensHero, Slider, Span, Text } from '../../../design-system';
import { BookButton } from '../../layout';

const SLOWEST = 80;
const FASTEST = 160;

export const RaveHero = () => {
  const [bpm, setBpm] = useState(128);

  return (
    <LensHero
      occasion="raves"
      bpm={bpm}
      spotClassName="top-28 left-[max(9vw,calc(50vw-210px))] w-[min(82vw,420px)] md:top-[clamp(120px,13vw,196px)] md:right-[6vw] md:left-auto md:w-[min(38vw,560px)]"
      className="flex flex-col pb-7 md:min-h-[calc(min(38vw,560px)+min(18vw,280px)+200px)]"
    >
      <Box className="px-gutter pt-[min(100vw,480px)] md:w-[42%] md:pt-8">
        <Text size="lead">{OCCASION_DETAILS.raves.line}</Text>
        <Box className="mt-4 grid max-w-85 gap-1 md:mt-7">
          <Label htmlFor="bpm" className="flex justify-between">
            <Span>Tempo</Span>
            <Span className="tabular-nums">{bpm} BPM</Span>
          </Label>
          <Slider id="bpm" min={SLOWEST} max={FASTEST} value={bpm} onValueChange={setBpm} />
        </Box>
        <BookButton className="mt-5">Book your rave</BookButton>
      </Box>
      <Box className="mt-auto flex items-end justify-between px-gutter pt-10">
        <Heading
          as="h1"
          size="hero"
          className="pb-[0.04em] text-[min(42vw,520px)] leading-[0.74] tracking-[-0.035em] md:text-[min(33vw,520px)]"
        >
          Raves
        </Heading>
        <Text size="note" className="hidden pb-3.5 text-right lg:block">
          Shot at Pool Therapy 2.0
        </Text>
      </Box>
    </LensHero>
  );
};
