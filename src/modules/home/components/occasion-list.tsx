import { OCCASION_DETAILS, OCCASIONS, type Occasion } from '../../../constants/occasions';
import { cn, List, ListItem, Shape, Span } from '../../../design-system';

export interface OccasionListProps {
  value: Occasion;
  onChange: (occasion: Occasion) => void;
}

export const OccasionList = ({ value, onChange }: OccasionListProps) => (
  <List className="md:mt-7">
    {OCCASIONS.map((occasion) => {
      const isChosen = occasion === value;
      const choose = () => onChange(occasion);

      return (
        <ListItem key={occasion} className="h-[clamp(48px,5.9vw,86px)]">
          <button
            type="button"
            data-occasion={occasion}
            aria-pressed={isChosen}
            onClick={choose}
            onFocus={choose}
            onMouseEnter={choose}
            className="flex h-full cursor-pointer items-center text-[clamp(42px,5.7vw,84px)] leading-none tracking-[-0.02em] whitespace-nowrap focus-visible:-outline-offset-2 focus-visible:outline-current"
          >
            <Shape className={cn('mr-0 w-0', isChosen && 'mr-[0.26em] w-[0.72em]')} />
            <Span className="voice">{OCCASION_DETAILS[occasion].name}</Span>
          </button>
        </ListItem>
      );
    })}
  </List>
);
