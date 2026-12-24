import type { PointerEvent } from 'react';

import {
  Box,
  Columns,
  cssVars,
  Heading,
  Photo,
  Section,
  Stack,
  Text,
} from '../../../design-system';

const TRAIL = [1, 0.55, 0.4, 0.28, 0.18, 0.1];
const REACH = -4;

const setSmear = (element: HTMLElement, x: number, y: number) => {
  element.style.setProperty('--smear-x', x.toFixed(2));
  element.style.setProperty('--smear-y', y.toFixed(2));
};

const smear = ({ currentTarget, clientX, clientY }: PointerEvent<HTMLElement>) => {
  const box = currentTarget.getBoundingClientRect();
  setSmear(
    currentTarget,
    ((clientX - box.left) / box.width - 0.5) * REACH,
    ((clientY - box.top) / box.height - 0.5) * REACH,
  );
};

const settle = ({ currentTarget }: PointerEvent<HTMLElement>) => setSmear(currentTarget, 0, 0);

export const LongShutter = () => (
  <Section className="overflow-hidden px-gutter pt-18 pb-8 md:pt-35 md:pb-15">
    <Columns className="items-center">
      <Stack className="gap-6 md:col-span-5">
        <Heading as="h2" size="poster" className="md:text-[clamp(60px,8.6vw,132px)]">
          Long shutter
        </Heading>
        <Text size="lead">Pull across the photo and let the light smear.</Text>
      </Stack>
      <Box
        onPointerMove={smear}
        onPointerLeave={settle}
        className="relative h-[100vw] max-h-[740px] cursor-crosshair [--smear-x:0] [--smear-y:0] md:col-span-7 md:h-[52vw]"
      >
        {TRAIL.map((opacity, step) => (
          <Box
            key={step}
            style={cssVars({
              '--step': step,
              '--opacity': opacity,
              '--depth': TRAIL.length - step,
            })}
            className="absolute top-1/2 left-1/2 z-(--depth) aspect-square w-[72%] opacity-(--opacity) [transform:translate(-50%,-50%)_translate(calc(var(--smear-x)*var(--step)*26px),calc(var(--smear-y)*var(--step)*20px))_scale(calc(1+var(--step)*.07))_rotate(calc(var(--step)*5deg))] overflow-hidden transition-transform duration-[calc(120ms+var(--step)*90ms)] ease-out clip-shape md:w-[58%]"
          >
            <Photo
              name="party-dance"
              alt={step === 0 ? 'Woman dancing in sunglasses, trailed by the same photo' : ''}
              sizes="(min-width: 768px) 60vw, 100vw"
              className="object-[52%_40%]"
            />
          </Box>
        ))}
      </Box>
    </Columns>
  </Section>
);
