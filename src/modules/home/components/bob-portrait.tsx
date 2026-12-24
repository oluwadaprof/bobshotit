import { Box, Photo } from '../../../design-system';

const SIZES = '(min-width: 1536px) 560px, (min-width: 768px) 40vw, 86vw';

/** Bob inside the occasion's silhouette. Point at him and he comes closer. */
export const BobPortrait = () => (
  <Box className="group/bob relative aspect-square overflow-hidden bg-accent clip-shape motion-occasion">
    <Photo
      name="bob"
      alt="Bob Shotit, the photographer, in a brown cap and black T-shirt"
      sizes={SIZES}
      className="object-[50%_30%]"
    />
    <Photo
      name="bob-close"
      alt=""
      sizes={SIZES}
      className="absolute inset-0 object-[50%_40%] opacity-0 transition-opacity duration-300 group-hover/bob:opacity-100"
    />
  </Box>
);
