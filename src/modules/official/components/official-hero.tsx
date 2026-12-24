import { OCCASION_DETAILS } from '../../../constants/occasions';
import { Box, Heading, LensHero, Nav, Photo, Text } from '../../../design-system';
import { BookButton } from '../../layout';
import { OFFICIAL_SECTIONS } from '../official-photos';

const SectionLedger = () => (
  <Nav
    aria-label="On this page"
    className="absolute inset-x-gutter bottom-0 grid grid-cols-2 gap-x-grid lg:grid-cols-4"
  >
    {OFFICIAL_SECTIONS.map(({ id, photo, title }) => (
      <a
        key={id}
        href={`#${id}`}
        className="group/entry grid grid-cols-[56px_minmax(0,1fr)] items-center gap-2.5 border-t-2 border-ink py-4 text-[16px] leading-tight font-semibold no-underline motion-occasion hover:border-t-[6px] hover:pt-3 md:grid-cols-[72px_minmax(0,1fr)] md:gap-4 md:text-body lg:grid-cols-[96px_minmax(0,1fr)]"
      >
        <Photo
          eager
          name={photo}
          alt=""
          sizes="96px"
          className="aspect-[4/5] h-auto grayscale motion-occasion group-hover/entry:grayscale-0"
        />
        {title}
      </a>
    ))}
  </Nav>
);

export const OfficialHero = () => (
  <LensHero
    occasion="official"
    spotClassName="top-[170px] left-[max(14vw,calc(50vw-180px))] w-[min(72vw,360px)] md:top-29 md:right-[2vw] md:left-auto md:w-[min(41vw,600px)]"
    className="pb-72 md:min-h-[calc(min(41vw,600px)+400px)] md:pb-72 lg:min-h-[calc(min(41vw,600px)+330px)] lg:pb-52"
  >
    <Box className="px-gutter md:w-[56%] md:pt-[clamp(24px,6.5vw,96px)]">
      <Heading
        as="h1"
        size="hero"
        className="text-[clamp(64px,11vw,164px)] leading-[0.92] tracking-[-0.035em]"
      >
        Official
      </Heading>
      <Text size="lead" className="mt-[min(86vw,410px)] md:mt-6">
        {OCCASION_DETAILS.official.line}
      </Text>
      <BookButton className="mt-8">Book for your brand</BookButton>
    </Box>
    <SectionLedger />
  </LensHero>
);
