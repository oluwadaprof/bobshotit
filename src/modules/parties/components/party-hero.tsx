import { OCCASION_DETAILS } from '../../../constants/occasions';
import {
  Box,
  Button,
  cssVars,
  Heading,
  HStack,
  LensHero,
  Marquee,
  Span,
  Text,
} from '../../../design-system';
import { BookButton } from '../../layout';
import { useSplats, type Splat } from '../hooks/use-splats';
import { PARTY_CALLS } from '../party-photos';

const WaterSplat = ({ x, y, size, turn, colour }: Splat) => (
  <Box
    aria-hidden="true"
    style={cssVars({
      '--left': `${x - size / 2}px`,
      '--top': `${y - size / 2}px`,
      '--size': `${size}px`,
      '--turn': `${turn}deg`,
      '--colour': colour,
    })}
    className="pointer-events-none absolute top-(--top) left-(--left) -z-20 size-(--size) rotate-(--turn) animate-hit bg-(--colour) clip-shape"
  />
);

export const PartyHero = () => {
  const { splats, throwAtPointer, throwAnywhere } = useSplats();

  return (
    <LensHero
      occasion="parties"
      onClick={throwAtPointer}
      spotClassName="top-18 left-[max(2vw,calc(50vw-240px))] w-[min(96vw,480px)] md:top-23 md:right-0 md:left-auto md:w-[min(50vw,740px)]"
      className="cursor-crosshair pb-24 md:min-h-[calc(min(50vw,740px)+240px)]"
      backdrop={
        <>
          {splats.map((splat) => (
            <WaterSplat key={splat.id} {...splat} />
          ))}
          <Box aria-hidden="true" className="absolute inset-x-0 bottom-0">
            <Marquee className="bg-ink py-4 text-ground" runClassName="gap-10 pr-10">
              {[...PARTY_CALLS, ...PARTY_CALLS, ...PARTY_CALLS].map((call, index) => (
                <Span key={index} className="text-[24px] leading-[1.2] whitespace-nowrap voice">
                  {call}
                </Span>
              ))}
            </Marquee>
          </Box>
        </>
      }
    >
      <Box className="px-gutter pt-[min(100vw,500px)] md:w-1/2 md:pt-[clamp(32px,6.5vw,96px)]">
        <Heading as="h1" size="hero" className="text-[clamp(96px,16vw,236px)] leading-[0.82]">
          Parties
        </Heading>
        <Text size="lead" className="mt-8">
          {OCCASION_DETAILS.parties.line}
        </Text>
        <BookButton className="mt-8">Book your party</BookButton>
        <HStack className="mt-5 gap-4">
          <Button variant="outline" onClick={throwAnywhere}>
            Throw some water
          </Button>
          <Text size="note" className="hidden lg:block">
            or click anywhere
          </Text>
        </HStack>
      </Box>
    </LensHero>
  );
};
