import { useState, type ChangeEvent } from 'react';

import {
  Box,
  Button,
  Columns,
  cssVars,
  Flex,
  HStack,
  Label,
  Section,
  Shape,
  Text,
} from '../../../design-system';
import { balloonSize, clampAge } from '../age';

export const AgeBalloons = () => {
  const [age, setAge] = useState<number | null>(30);
  const count = age ?? 0;

  const step = (by: number) => setAge(clampAge(count + by));
  const handleChange = ({ target }: ChangeEvent<HTMLInputElement>) =>
    setAge(target.value === '' ? null : clampAge(Number(target.value)));

  return (
    <Section className="px-gutter py-18 md:py-30">
      <Columns className="items-center gap-y-10">
        <Box className="md:col-span-5">
          <Label htmlFor="age" className="block text-title tracking-[-0.02em] voice">
            Turning
          </Label>
          <HStack className="mt-7">
            <Button
              size="icon"
              aria-label="One year younger"
              onClick={() => step(-1)}
              className="size-14 shrink-0 text-[32px] hover:scale-112 lg:size-16"
            >
              &minus;
            </Button>
            <input
              id="age"
              type="number"
              inputMode="numeric"
              min={1}
              max={100}
              value={age ?? ''}
              onChange={handleChange}
              className="w-[2.6ch] min-w-0 lg:w-[3.1ch] [appearance:textfield] border-0 border-b-4 border-ink bg-transparent p-0 text-center text-[clamp(84px,11vw,190px)] lg:text-[clamp(84px,13vw,190px)] leading-[0.9] font-extrabold tracking-[-0.04em] text-ink [font-stretch:118%] focus-visible:border-accent focus-visible:outline-0 [&::-webkit-inner-spin-button]:hidden"
            />
            <Button
              size="icon"
              aria-label="One year older"
              onClick={() => step(1)}
              className="size-14 shrink-0 text-[32px] hover:scale-112 lg:size-16"
            >
              +
            </Button>
          </HStack>
          <Text size="lead" className="mt-7">
            One balloon for every year.
          </Text>
        </Box>
        <Flex
          aria-hidden="true"
          style={cssVars({ '--size': `${balloonSize(count)}px` })}
          className="min-h-65 flex-wrap content-center justify-center gap-2 md:col-span-6 md:col-start-7 md:min-h-120"
        >
          {Array.from({ length: count }, (_, index) => (
            <Shape
              key={index}
              className="w-[calc(var(--size)*0.62)] hover:-translate-y-3.5 nth-[3n]:bg-support nth-[5n+2]:bg-ink lg:w-(--size)"
            />
          ))}
        </Flex>
      </Columns>
    </Section>
  );
};
