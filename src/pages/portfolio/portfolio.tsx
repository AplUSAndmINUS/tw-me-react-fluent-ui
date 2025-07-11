import React from 'react';

import { ImageCard } from '../../theme/components/card/card-image/card-image';
import { FilterToolbar } from '../../theme/components/filter-toolbar/filter-toolbar';
import { UnifiedContentManager } from '../../theme/components/unified-content-manager/unified-content-manager';
import { ContentSquare } from '../../theme/components/content-square/content-square';
import { ViewportGrid } from '../../theme/layouts/ViewportGrid';
import { LayoutGrid } from '../../theme/layouts/LayoutGrid';
import { ROUTES } from '../../routing/constants';
import {
  useDeviceOrientation,
  useIsMobile,
  useIsTablet,
} from '../../theme/hooks/useMediaQuery';
import { useNavigate } from 'react-router-dom';

interface PortfolioProps {
  isContentScreen?: boolean;
}

export const Portfolio: React.FC<PortfolioProps> = ({ isContentScreen }) => {
  const [showContentScreen, setShowContentScreen] = React.useState(true);
  const isLargeTabletPortrait = useDeviceOrientation() === 'large-portrait';
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();
  const navigate = useNavigate();
  // You can add a portfolio-specific image here
  const portfolioImage = require('./assets/Portfolio1280x1815.jpg');

  React.useEffect(() => {
    if (isContentScreen) {
      setShowContentScreen(true);
    } else {
      setShowContentScreen(false);
    }
  }, [isContentScreen]);

  return (
    <ViewportGrid
      leftChildren={<ImageCard image={portfolioImage} imageText='portfolio' />}
      rightChildren={
        <div
          style={{
            width: '100%',
            maxWidth: isMobile ? '100%' : '62dvw',
            paddingRight: isLargeTabletPortrait ? '2rem' : '0',
          }}
        >
          {showContentScreen ? (
            <LayoutGrid
              columns={isMobile || isTablet ? 2 : 3}
              maxWidth='700px'
              margin='0 auto'
              gap='1.5rem'
            >
              {ROUTES.map((route) => {
                if (route.isContentScreen) {
                  return (
                    <ContentSquare
                      key={route.path}
                      name={route.name}
                      date={new Date().toString()}
                      onClick={() => navigate(`/${route.path}`)}
                    />
                  );
                }
                return null;
              })}
            </LayoutGrid>
          ) : (
            <>
              <FilterToolbar />
              <UnifiedContentManager contentType='portfolio' />
            </>
          )}
        </div>
      }
      respectLayoutPreference={true}
    />
  );
};

export default Portfolio;
