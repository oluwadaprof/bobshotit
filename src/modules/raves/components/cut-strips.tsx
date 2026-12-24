import { Box, cssVars, Flex, Photo } from '../../../design-system';
import { createRipple } from '../../../lib/ripple';

const OFFSETS = [0, -34, 22, -12, 46, -52, 14, -26, 38, -8, -44, 18];

const ripple = createRipple({
  property: '--lift',
  height: 90,
  unit: 'px',
  sharpness: 30,
  alternate: true,
});

/** One photo cut into twelve strips; each strip shows its own twelfth of it. */
export const CutStrips = () => (
  <Flex
    role="img"
    aria-label="Woman in braids and sunglasses dancing, cut into twelve strips"
    className="h-105 overflow-hidden md:h-[min(57vw,820px)]"
    {...ripple}
  >
    {OFFSETS.map((offset, index) => (
      <Box
        key={index}
        style={cssVars({ '--rest': `${offset}px`, '--slice': `${index * -100}%` })}
        className="group/strip relative min-w-0 flex-1 translate-y-[calc(var(--rest)+var(--lift,0px))] overflow-hidden motion-occasion [transition-property:translate]"
      >
        <Photo
          name="party-dance"
          alt=""
          sizes="100vw"
          className="absolute top-0 left-(--slice) w-[1200%] max-w-none object-[50%_30%] grayscale contrast-125 motion-occasion group-hover/strip:filter-none"
        />
      </Box>
    ))}
  </Flex>
);
