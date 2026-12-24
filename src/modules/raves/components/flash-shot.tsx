import { useRef, useState } from 'react';

import { Button, Flex, Heading, Photo, Section } from '../../../design-system';

const RECHARGE = 900;
const FOCUS = 'object-[50%_35%]';

export const FlashShot = () => {
  const lastShot = useRef(-RECHARGE);
  const [shots, setShots] = useState(0);

  // Flashes stay under about one a second, so they are safe for photosensitive visitors.
  const fire = () => {
    const now = performance.now();
    if (now - lastShot.current < RECHARGE) return;
    lastShot.current = now;
    setShots((current) => current + 1);
  };

  return (
    <Section className="relative mt-18 h-[120vw] max-h-[940px] overflow-hidden md:mt-30 md:h-[64vw]">
      <Photo
        name="party-shrug"
        alt="Woman in sunglasses with open hands, in the dark until you fire the flash"
        sizes="100vw"
        className={`${FOCUS} brightness-[0.13] grayscale`}
      />
      {shots > 0 && (
        <Photo
          key={shots}
          name="party-shrug"
          alt=""
          sizes="100vw"
          className={`absolute inset-0 animate-flash ${FOCUS}`}
        />
      )}
      <Flex className="absolute inset-x-gutter bottom-7 flex-wrap items-end justify-between gap-6 md:bottom-14">
        <Heading as="h2" size="poster">
          You take one
        </Heading>
        <Button onClick={fire}>Fire the flash</Button>
      </Flex>
    </Section>
  );
};
