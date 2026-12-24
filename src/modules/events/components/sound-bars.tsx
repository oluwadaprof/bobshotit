import { cssVars, Flex } from '../../../design-system';
import { createRipple } from '../../../lib/ripple';

const BAR_COUNT = 84;

const barHeight = (index: number) =>
  Math.round(
    16 +
      30 * Math.abs(Math.sin(index * 0.37)) * Math.abs(Math.cos(index * 0.11)) +
      14 * Math.abs(Math.sin(index * 1.9)),
  );

const BARS = Array.from({ length: BAR_COUNT }, (_, index) => barHeight(index));

const ripple = createRipple({ property: '--press', height: 0.9, sharpness: 60 });

export const SoundBars = () => (
  <Flex
    aria-hidden="true"
    className="absolute inset-x-gutter bottom-0 h-19 items-end gap-[3px] md:gap-[5px]"
    {...ripple}
  >
    {BARS.map((height, index) => (
      <i
        key={index}
        style={cssVars({ '--height': `${height}px` })}
        className="h-(--height) flex-1 origin-bottom scale-y-[calc(1-var(--press,0))] bg-accent transition-transform duration-500 ease-out max-md:nth-[n+40]:hidden"
      />
    ))}
  </Flex>
);
