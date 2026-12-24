import { Box, cssVars, Photo, Section, SectionIntro, Span } from '../../../design-system';
import { stickerHandlers } from '../lib/sticker-handlers';
import { STICKERS, type StickerDetails } from '../party-photos';

const Sticker = ({ photo, alt, left, top, size, tilt }: StickerDetails) => (
  <button
    type="button"
    aria-label={`Sticker: ${alt}`}
    style={cssVars({
      '--left': left,
      '--top': top,
      '--size': `${size}px`,
      '--tilt': `${tilt}deg`,
    })}
    className="absolute top-(--top) left-[min(var(--left),calc(100%-var(--size)*0.64))] aspect-square w-[calc(var(--size)*0.62)] rotate-(--tilt) cursor-grab touch-none drop-shadow-[0_6px_0_#0003] active:z-10 active:cursor-grabbing md:w-[calc(var(--size)*0.8)] lg:w-(--size)"
    {...stickerHandlers}
  >
    <Span className="block size-full bg-white p-2.5 clip-shape">
      <Photo name={photo} alt="" sizes="290px" className="pointer-events-none clip-shape" />
    </Span>
  </button>
);

export const StickerWall = () => (
  <Section className="px-gutter pt-2 pb-18 md:pt-10 md:pb-35">
    <SectionIntro title="Make a mess of it">
      Drag the stickers, or move them with the arrow keys.
    </SectionIntro>
    <Box className="relative mt-10 h-110 overflow-clip bg-[#a81c0c] [overflow-clip-margin:24px] md:h-160">
      {STICKERS.map((sticker) => (
        <Sticker key={sticker.photo} {...sticker} />
      ))}
    </Box>
  </Section>
);
