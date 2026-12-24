import { Link } from 'react-router-dom';

import { nextOccasion, OCCASION_DETAILS, type Occasion } from '../../../constants/occasions';
import { occasionRoute } from '../../../constants/routes';
import { Shape, Span } from '../../../design-system';

export const NextOccasion = ({ after }: { after: Occasion }) => {
  const next = nextOccasion(after);

  return (
    <Link
      to={occasionRoute(next)}
      data-occasion={next}
      className="group/next flex items-center justify-between gap-grid bg-ground px-gutter py-12 text-ink no-underline focus-visible:-outline-offset-8 md:py-18"
    >
      <Span>
        <Span className="block text-lead">Next occasion</Span>
        <Span className="block text-[clamp(48px,11vw,168px)] leading-[0.95] tracking-[-0.02em] voice">
          {OCCASION_DETAILS[next].name}
        </Span>
      </Span>
      <Shape className="w-[clamp(72px,13vw,190px)] group-hover/next:scale-110 group-hover/next:rotate-30" />
    </Link>
  );
};
