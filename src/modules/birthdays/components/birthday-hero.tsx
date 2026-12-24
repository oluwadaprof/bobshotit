import { OCCASION_DETAILS } from '../../../constants/occasions';
import { Box, Heading, LensHero, Photo, Text } from '../../../design-system';
import { BookButton } from '../../layout';

export const BirthdayHero = () => (
  <LensHero
    occasion="birthdays"
    spotClassName="top-23 left-[max(14vw,calc(50vw-190px))] w-[min(72vw,380px)] md:top-24 md:right-[4vw] md:left-auto md:w-[min(40vw,580px)]"
    className="pb-44 md:min-h-[calc(min(40vw,580px)+360px)] md:pb-0"
  >
    <Box className="px-gutter pt-[min(80vw,420px)] md:w-[58%] md:pt-[clamp(40px,8vw,120px)]">
      <Heading as="h1" size="hero" className="text-[clamp(46px,8.4vw,124px)] tracking-[-0.035em]">
        Birthdays
      </Heading>
      <Text size="lead" className="mt-5">
        {OCCASION_DETAILS.birthdays.line}
      </Text>
      <BookButton className="mt-8">Book the day</BookButton>
    </Box>
    <Box className="absolute right-gutter bottom-2 aspect-square w-[min(42vw,200px)] animate-bob overflow-hidden clip-shape md:right-auto md:bottom-6 md:left-[calc(var(--gutter)+27vw)] md:w-[min(23vw,330px)]">
      <Photo eager name="bday-face" alt="Woman laughing behind her hand" sizes="330px" />
    </Box>
  </LensHero>
);
