import { cssVars, Figure, Flex, Photo, Section, SectionIntro } from '../../../design-system';
import { createRipple } from '../../../lib/ripple';
import { LIGHT_WAVES } from '../event-photos';

const ripple = createRipple({ property: '--lift', height: -70, unit: 'px', sharpness: 30 });

const waveOffset = (index: number) => `${Math.round(42 * Math.sin(index * 0.785))}px`;

export const LightWaves = () => (
  <Section className="py-18 md:py-30">
    <SectionIntro title="Light Waves" className="px-gutter">
      A worship night told through hands. Run along it.
    </SectionIntro>
    <Flex
      role="group"
      aria-label="Hands and faces from Light Waves"
      tabIndex={0}
      className="mt-2 h-100 items-center gap-2.5 overflow-x-auto px-gutter md:mt-12 md:h-140 md:overflow-visible"
      {...ripple}
    >
      {LIGHT_WAVES.map(({ photo, alt }, index) => (
        <Figure
          key={photo}
          style={cssVars({ '--rest': waveOffset(index) })}
          className="h-75 w-55 shrink-0 translate-y-[calc(var(--rest)+var(--lift,0px))] overflow-hidden rounded-occasion [transition:flex-grow_var(--pace)_var(--curve),translate_.5s_ease-out] md:h-96 md:w-0 md:shrink md:grow md:hover:grow-[2.6]"
        >
          <Photo name={photo} alt={alt} sizes="(min-width: 768px) 24vw, 220px" />
        </Figure>
      ))}
    </Flex>
  </Section>
);
