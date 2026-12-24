import { Figure, FigureCaption, Flex, Photo } from '../../../design-system';
import { BIRTHDAY_PAIR } from '../birthday-photos';

export const BirthdayPair = () => (
  <Flex className="page flex-col md:h-[min(56vw,820px)] md:flex-row">
    {BIRTHDAY_PAIR.map(({ photo, alt, caption, focus }) => (
      <Figure
        key={photo}
        className="relative aspect-[0.9] min-w-0 overflow-hidden motion-occasion md:aspect-auto md:flex-[1_1_0] md:hover:grow-[1.45]"
      >
        <Photo name={photo} alt={alt} sizes="(min-width: 768px) 60vw, 100vw" className={focus} />
        <FigureCaption className="absolute bottom-10 left-gutter rounded-full bg-ground px-5.5 py-3 text-[clamp(20px,2vw,28px)] leading-[1.1]">
          {caption}
        </FigureCaption>
      </Figure>
    ))}
  </Flex>
);
