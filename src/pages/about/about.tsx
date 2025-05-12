import React from 'react';

import { ImageCard } from '../../theme/components/card/card-image/card-image';
import { ViewportGrid } from '../../theme/layouts/ViewportGrid';
import { useAppTheme } from '../../theme/hooks/useAppTheme';
import { IExtendedTheme } from '../../theme/theme';
import { useDeviceOrientation } from '../../theme/hooks/useMediaQuery';

const AboutContent = (theme: IExtendedTheme) => {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '1rem',
        padding: '1rem',
      }}
    >
      {Array.from({ length: 20 }).map((_, index) => (
        <React.Fragment key={index}>
          <div
            style={{
              color: theme.palette.neutralPrimary,
              padding: '8px',
              borderBottom: `1px solid ${theme.palette.neutralLight}`,
            }}
          >
            This is my About Page! (Column 1)
          </div>
          <div
            style={{
              color: theme.palette.neutralPrimary,
              padding: '8px',
              borderBottom: `1px solid ${theme.palette.neutralLight}`,
            }}
          >
            This is my About Page! (Column 2)
          </div>
        </React.Fragment>
      ))}
    </div>
  );
};

export const About: React.FC = () => {
  const { theme } = useAppTheme();
  const orientation = useDeviceOrientation();

  return (
    <ViewportGrid
      leftChildren={<ImageCard orientation={orientation} />}
      rightChildren={<AboutContent {...theme} />}
      respectLayoutPreference={true}
    />
  );
};

export default About;
