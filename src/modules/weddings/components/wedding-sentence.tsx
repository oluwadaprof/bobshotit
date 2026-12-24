import { Photo, Section, Text, type PhotoName } from '../../../design-system';

const InlinePhoto = ({ name }: { name: PhotoName }) => (
  <Photo
    name={name}
    alt=""
    sizes="160px"
    className="mx-[0.08em] inline-block h-[0.9em] w-[1.5em] rounded-full align-[-0.12em]"
  />
);

export const WeddingSentence = () => (
  <Section className="px-gutter pt-8 pb-20 text-center md:pt-18 md:pb-37">
    <Text className="mx-auto max-w-[16em] text-[clamp(32px,5vw,76px)] leading-[1.22] tracking-[-0.025em] text-balance voice">
      The beads <InlinePhoto name="d-beads" /> the bow, the naira <InlinePhoto name="wed-notes" />{' '}
      in the cap, and the kiss <InlinePhoto name="wed-kiss" /> nobody had to ask for.
    </Text>
  </Section>
);
