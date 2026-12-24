import { cn, cssVars, Marquee, Photo, photoRatio, Section, Span } from '../../../design-system';
import { FILM_STRIPS } from '../party-photos';

export const FilmStrips = () => (
  <Section
    aria-label="Frames from Pool Therapy 2.0"
    className="grid gap-4.5 overflow-hidden pb-18 md:pb-35"
  >
    {FILM_STRIPS.map((strip, stripIndex) => (
      <Marquee
        key={strip.join()}
        runClassName="gap-4.5 pr-4.5"
        trackClassName={cn(
          '[animation-duration:40s]',
          stripIndex % 2 === 1 && '[animation-direction:reverse]',
        )}
      >
        {[...strip, ...strip].map((photo, index) => (
          <Span
            key={index}
            style={cssVars({ '--ratio': photoRatio(photo) })}
            className="block aspect-(--ratio) h-45 shrink-0 md:h-[min(26vw,360px)]"
          >
            <Photo name={photo} alt="" sizes="480px" />
          </Span>
        ))}
      </Marquee>
    ))}
  </Section>
);
