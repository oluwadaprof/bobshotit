import { OCCASION_DETAILS, OCCASIONS } from '../../../constants/occasions';
import { fallbackSource, LENS_SIZES, photoSources, type PhotoName } from '../../../design-system';

interface NetworkInformation {
  saveData?: boolean;
}

const settle = (image: HTMLImageElement) =>
  image.complete ? Promise.resolve() : image.decode().catch(() => undefined);

/** The first page arrives as its own chunk, so its photos exist only once it has rendered. */
export const whenPageRendered = () =>
  new Promise<void>((resolve) => {
    const check = () => {
      if (document.getElementById('content')) resolve();
      else requestAnimationFrame(check);
    };
    check();
  });

/** Everything the first screen needs: its eager photos and the typeface. */
export const criticalMedia = (): Promise<unknown>[] => [
  document.fonts?.ready ?? Promise.resolve(),
  ...[...document.querySelectorAll<HTMLImageElement>('img[loading="eager"]')].map(settle),
];

const savesData = () =>
  Boolean((navigator as Navigator & { connection?: NetworkInformation }).connection?.saveData);

/** A detached <picture> picks the same file the page will, so the later visit is a cache hit. */
const fetchPhoto = (name: PhotoName) => {
  const picture = document.createElement('picture');
  const sources = photoSources(name).map(({ type, srcSet }) =>
    Object.assign(document.createElement('source'), { type, sizes: LENS_SIZES, srcset: srcSet }),
  );
  const image = document.createElement('img');
  picture.append(...sources, image);
  image.src = fallbackSource(name);
};

/** Once the page is open, brings in the rest of its photos and the other pages' heroes. */
export const loadRemainingMedia = () => {
  if (savesData()) return;
  document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((image) => {
    image.loading = 'eager';
  });
  OCCASIONS.forEach((occasion) => fetchPhoto(OCCASION_DETAILS[occasion].photo));
};
