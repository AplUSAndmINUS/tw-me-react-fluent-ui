import React from 'react';

import { ImageCard } from '../../theme/components/card/card-image/card-image';
import { FilterToolbar } from '../../theme/components/filter-toolbar/filter-toolbar';
import { UnifiedContentManager } from '../../theme/components/unified-content-manager/unified-content-manager';
import { ViewportGrid } from '../../theme/layouts/ViewportGrid';
import { useDeviceOrientation, useIsMobile } from '../../theme/hooks/useMediaQuery';

export const Books: React.FC = () => {
  const isLargeTabletPortrait = useDeviceOrientation() === 'large-portrait';
  const isMobile = useIsMobile();
  // You can add a books-specific image here
  const booksImage = 'https://picsum.photos/400/600?random=books';

  return (
    <ViewportGrid
      leftChildren={<ImageCard image={booksImage} imageText='books' />}
      rightChildren={
        <div
          style={{
            width: '100%',
            maxWidth: isMobile ? '100%' : '62dvw',
            paddingRight: isLargeTabletPortrait ? '2rem' : '0',
          }}
        >
          <FilterToolbar />
          <UnifiedContentManager contentType='books' />
        </div>
      }
      respectLayoutPreference={true}
    />
  );
};

export default Books;
