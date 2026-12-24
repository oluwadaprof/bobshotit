import { useEffect, useRef, useState } from 'react';

import { useCalm } from '../../../hooks/use-calm';
import { useInView } from '../../../hooks/use-in-view';
import { Box, Button, fallbackSource, Figure, type PhotoName } from '../../primitives';
import { cn } from '../../utils';

export interface FilmProps {
  /** File name in public/media/films; the poster is the photo of the same name. */
  name: Extract<PhotoName, `bts-${string}`>;
  label: string;
  className?: string;
  windowClassName?: string;
  filmClassName?: string;
}

/** A silent loop behind the occasion's silhouette. It only downloads and plays while in view. */
export const Film = ({ name, label, className, windowClassName, filmClassName }: FilmProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isInView = useInView(videoRef);
  const isCalm = useCalm();
  const [isPlaying, setIsPlaying] = useState(!isCalm);

  useEffect(() => setIsPlaying(!isCalm), [isCalm]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isInView && isPlaying) void video.play()?.catch(() => undefined);
    else video.pause();
  }, [isInView, isPlaying]);

  return (
    <Figure className={cn('grid justify-items-start gap-3.5', className)}>
      <Box
        className={cn(
          'aspect-square w-full overflow-hidden bg-support clip-shape motion-occasion hover:clip-frame',
          windowClassName,
        )}
      >
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          poster={fallbackSource(name)}
          aria-label={label}
          className={cn('block size-full object-cover', filmClassName)}
        >
          <source src={`/media/films/${name}.webm`} type="video/webm" />
          <source src={`/media/films/${name}.mp4`} type="video/mp4" />
        </video>
      </Box>
      <Button variant="outline" onClick={() => setIsPlaying((current) => !current)}>
        {isPlaying ? 'Pause film' : 'Play film'}
      </Button>
    </Figure>
  );
};
