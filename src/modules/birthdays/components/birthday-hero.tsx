import { OCCASION_DETAILS } from '../../../constants/occasions';
import { Box, Button, Flex, Heading, LensHero, Text } from '../../../design-system';
import { BookButton } from '../../layout';

export const BirthdayHero = () => (
  <LensHero
    occasion="birthdays"
    spotClassName="top-23 left-[max(14vw,calc(50vw-190px))] w-[min(72vw,380px)] md:top-24 md:right-[4%] md:left-auto md:w-[min(42vw,620px)]"
    className="pb-16 md:min-h-[calc(min(42vw,620px)+200px)] md:pb-0"
  >
    <Box className="px-gutter pt-[min(80vw,420px)] md:w-[58%] md:pt-[clamp(48px,11vw,170px)]">
      <Heading as="h1" size="hero" className="text-[clamp(46px,8.4vw,124px)] tracking-[-0.035em]">
        Birthdays
      </Heading>
      <Text size="lead" className="mt-5">
        {OCCASION_DETAILS.birthdays.line}
      </Text>
      <Flex className="mt-8 flex-wrap gap-3">
        <BookButton>Book the day</BookButton>
        <Button asChild variant="outline">
          <a href="#turning">How old?</a>
        </Button>
      </Flex>
    </Box>
  </LensHero>
);
