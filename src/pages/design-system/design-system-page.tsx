import { Main } from '../../design-system';
import { useDocumentTitle } from '../../hooks/use-document-title';
import { DesignSystem } from '../../modules/design-system';

export const DesignSystemPage = () => {
  useDocumentTitle('Design system');

  return (
    <Main id="content" className="overflow-x-clip">
      <DesignSystem />
    </Main>
  );
};
