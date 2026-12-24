export interface ScrollMetrics {
  scrollTop: number;
  scrollHeight: number;
  viewportHeight: number;
}

export interface Track {
  /** The space above the tripod at the top of the page, which clears the header. */
  start: number;
  /** How far down it can move. */
  length: number;
}

const FLOOR_GAP = 20;
const HEADER_GAP = 16;

export const scrollDistance = ({ scrollHeight, viewportHeight }: ScrollMetrics) =>
  Math.max(0, scrollHeight - viewportHeight);

export const createTrack = (
  viewportHeight: number,
  headerHeight: number,
  tripodHeight: number,
): Track => {
  const start = headerHeight + HEADER_GAP;
  return { start, length: Math.max(1, viewportHeight - start - tripodHeight - FLOOR_GAP) };
};

export const tripodTop = (metrics: ScrollMetrics, { start, length }: Track) => {
  const distance = scrollDistance(metrics);
  const progress = distance > 0 ? Math.min(1, Math.max(0, metrics.scrollTop / distance)) : 0;
  return start + progress * length;
};
