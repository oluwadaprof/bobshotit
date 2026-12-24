import { useId, useState } from 'react';

import { Box, cn, Heading, Label, Photo, Section, Slider, Text } from '../../../design-system';
import { AGE_PHOTOS } from '../birthday-photos';

import { AgeText } from './age-text';

const YOUNGEST = 1;
const OLDEST = 100;

/** The age as numerals cut out of a birthday photo. Every new number brings the next photo. */
export const AgeNumber = () => {
  const id = useId();
  const [age, setAge] = useState(30);
  const current = age % AGE_PHOTOS.length;

  return (
    <Section id="turning" className="scroll-mt-4 px-gutter py-18 md:py-30">
      <Heading as="h2">Turning</Heading>
      <Box
        aria-hidden="true"
        className="relative isolate mt-6 aspect-[2] overflow-hidden md:mt-2 md:aspect-[2.35]"
      >
        {AGE_PHOTOS.map(({ photo, focus }, index) => (
          <Photo
            key={photo}
            name={photo}
            alt=""
            sizes="(min-width: 1536px) 1440px, 92vw"
            className={cn(
              'absolute inset-0 -z-10 opacity-0 transition-opacity duration-500',
              focus,
              index === current && 'opacity-100',
            )}
          />
        ))}
        {/* The ground colour covers the photo everywhere except inside the numerals. */}
        <svg viewBox="0 0 1000 440" preserveAspectRatio="xMidYMid slice" className="size-full">
          <mask id={id}>
            <rect width="1000" height="440" fill="#fff" />
            <AgeText age={age} className="fill-black" />
          </mask>
          <rect
            x="-200"
            y="-200"
            width="1400"
            height="840"
            mask={`url(#${id})`}
            className="fill-ground"
          />
          <AgeText age={age} className="fill-none stroke-ink stroke-[5]" />
        </svg>
      </Box>
      <Box className="mt-6 grid items-end gap-x-grid gap-y-8 md:mt-2 md:grid-cols-12">
        <Box className="grid gap-2 md:col-span-7">
          <Label htmlFor={`${id}-age`} className="text-subtitle">
            Slide to the age
          </Label>
          <Slider
            id={`${id}-age`}
            min={YOUNGEST}
            max={OLDEST}
            value={age}
            onValueChange={setAge}
            aria-valuetext={`Turning ${age}`}
          />
        </Box>
        <Text size="lead" className="md:col-span-4 md:col-start-9">
          First or fiftieth, it only happens once. Bob will be there before the candles are.
        </Text>
      </Box>
    </Section>
  );
};
