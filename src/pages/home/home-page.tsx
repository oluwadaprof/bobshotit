import { Main } from '../../design-system';
import { useDocumentTitle } from '../../hooks/use-document-title';
import { useOccasionTheme } from '../../hooks/use-occasion-theme';
import { BehindTheScene } from '../../modules/home/components/behind-the-scene';
import { DateCall } from '../../modules/home/components/date-call';
import { HomeHero } from '../../modules/home/components/home-hero';
import { RecentFrames } from '../../modules/home/components/recent-frames';
import { useOccasionStore } from '../../stores/use-occasion-store';

export const HomePage = () => {
  const { occasion, setOccasion } = useOccasionStore();

  useOccasionTheme(occasion);
  useDocumentTitle('Photographer in Lagos');

  return (
    <Main id="content" className="overflow-x-clip">
      <HomeHero occasion={occasion} onChoose={setOccasion} />
      <RecentFrames onPreview={setOccasion} />
      <BehindTheScene />
      <DateCall />
    </Main>
  );
};
