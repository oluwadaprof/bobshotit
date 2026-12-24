import {
  Columns,
  Figure,
  FigureCaption,
  PhotoFrame,
  Section,
  SectionIntro,
} from '../../../design-system';

import { FrameScrubber } from './frame-scrubber';

export const Conference = () => (
  <Section id="conferences" className="grid gap-12 px-gutter pb-18 md:pb-30">
    <SectionIntro title="Blockfest Africa">
      Two frames, seconds apart. Drag between the look and the listening.
    </SectionIntro>
    <FrameScrubber />
    <Columns>
      <Figure className="group/frame md:col-span-7">
        <PhotoFrame
          name="bf-listen"
          alt="Man in glasses, hand to his chin, listening in a crowded room"
          ratio={1.333}
          sizes="(min-width: 768px) 55vw, 92vw"
          photoClassName="object-[50%_30%]"
        />
        <FigureCaption className="mt-3 text-note">In the room</FigureCaption>
      </Figure>
      <Figure className="group/frame md:col-span-5">
        <PhotoFrame
          name="bf-floor"
          alt="Man in a blue shirt talking to someone in a busy hall"
          ratio={0.9405}
          sizes="(min-width: 768px) 40vw, 92vw"
          photoClassName="object-[50%_30%]"
        />
        <FigureCaption className="mt-3 text-note">On the floor</FigureCaption>
      </Figure>
    </Columns>
  </Section>
);
