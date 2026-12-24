import { Figure, Film, Grid, Loupe, PhotoFrame } from '../../../design-system';

import { Specimen } from './specimen';

export const Photography = () => (
  <>
    <Specimen title="Photo frame" note="Straight at rest, the occasion's shape on hover.">
      <Grid className="grid-cols-2 gap-grid">
        <Figure className="group/frame">
          <PhotoFrame name="studio-gele" alt="Woman in a blue gele" sizes="36vw" />
        </Figure>
        <Figure className="group/frame">
          <PhotoFrame name="studio-lean" alt="Woman leaning on a white box" sizes="36vw" />
        </Figure>
      </Grid>
    </Specimen>
    <Specimen title="Loupe" note="Colour follows the pointer or a finger.">
      <Loupe
        name="wed-bride"
        alt="Bride in coral beads"
        sizes="70vw"
        className="aspect-[5/3]"
        dimClassName="grayscale"
      />
    </Specimen>
    <Specimen title="Film" note="Plays only in view, and never on its own for reduced motion.">
      <Film name="bts-shoot" label="Bob on a shoot" className="max-w-90" />
    </Specimen>
  </>
);
