import React from 'react';
import { FilterToolbar } from '../../theme/components/filter-toolbar/filter-toolbar';
import { UnifiedContentManager } from '../../theme/components/unified-content-manager/unified-content-manager';

interface GenericContentPageProps {
  contentType:
    | 'blog'
    | 'music'
    | 'videos'
    | 'books'
    | 'github'
    | 'livestreams'
    | 'portfolio';
}

export const GenericContentPage: React.FC<GenericContentPageProps> = ({
  contentType,
}) => {
  return (
    <>
      <FilterToolbar />
      <UnifiedContentManager contentType={contentType} />
    </>
  );
};

export default GenericContentPage;
