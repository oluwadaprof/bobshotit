import { PHOTO_MANIFEST, type PhotoName } from '../../../constants/photo-manifest';

export type { PhotoName };

const FORMATS = ['avif', 'webp'] as const;
const FALLBACK_WIDTH = 960;

const photoUrl = (name: PhotoName, width: number, format: (typeof FORMATS)[number]) =>
  `/media/photos/${name}-${width}.${format}`;

export const photoSources = (name: PhotoName) =>
  FORMATS.map((format) => ({
    type: `image/${format}`,
    srcSet: PHOTO_MANIFEST[name].widths
      .map((width) => `${photoUrl(name, width, format)} ${width}w`)
      .join(', '),
  }));

export const fallbackSource = (name: PhotoName) => {
  const widths: readonly number[] = PHOTO_MANIFEST[name].widths;
  const width = widths.find((candidate) => candidate >= FALLBACK_WIDTH) ?? Math.max(...widths);
  return photoUrl(name, width, 'webp');
};

export const photoRatio = (name: PhotoName) =>
  PHOTO_MANIFEST[name].width / PHOTO_MANIFEST[name].height;
