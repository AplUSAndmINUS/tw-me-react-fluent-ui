import React from 'react';

import { ImageCard } from '../../theme/components/card/card-image/card-image';
import { FilterToolbar } from '../../theme/components/filter-toolbar/filter-toolbar';
import { UnifiedContentManager } from '../../theme/components/unified-content-manager/unified-content-manager';
import { ViewportGrid } from '../../theme/layouts/ViewportGrid';
import { useDeviceOrientation } from '../../theme/hooks/useMediaQuery';

export const Books: React.FC = () => {
  const isLargeTabletPortrait = useDeviceOrientation() === 'large-portrait';
  // You can add a books-specific image here
  const booksImage = 'https://via.placeholder.com/400x600/444/fff?text=Books';

  return (
    <ViewportGrid
      leftChildren={<ImageCard image={booksImage} />}
      rightChildren={
        <div
          style={{
            width: '100%',
            maxWidth: '62dvw',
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
