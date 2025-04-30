import React from 'react';

import { ImageCard } from '../../theme/components/card/card-image/card-image';
import { ViewportGrid } from '../../theme/layouts/grid-components';
import { useAppTheme } from '../../theme/ThemeProvider';
import { IExtendedTheme } from '../../theme/theme';

const AboutContent = (theme: IExtendedTheme) => {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '16px',
        padding: '16px',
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

  return (
    <ViewportGrid
      leftChildren={<ImageCard />}
      rightChildren={<AboutContent {...theme} />}
      respectLayoutPreference={true}
    />
  );
};

export default About;
