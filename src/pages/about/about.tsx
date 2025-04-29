import React from 'react';

import { ImageCard } from '../../theme/components/card/card-image/card-image';
import { ViewportGrid } from '../../theme/layouts/grid-components';
import { useAppTheme } from '../../theme/ThemeProvider';
import { IExtendedTheme } from '../../theme/theme';

const AboutContent = (theme: IExtendedTheme) => {
  // adding lots of lines so it can scroll
  return (
    <>
      <p style={{ color: theme.palette.neutralPrimary }}>This is my About Page!</p>
      <p style={{ color: theme.palette.neutralPrimary }}>This is my About Page!</p>
      <p style={{ color: theme.palette.neutralPrimary }}>This is my About Page!</p>
      <p style={{ color: theme.palette.neutralPrimary }}>This is my About Page!</p>
      <p style={{ color: theme.palette.neutralPrimary }}>This is my About Page!</p>
      <p style={{ color: theme.palette.neutralPrimary }}>This is my About Page!</p>
      <p style={{ color: theme.palette.neutralPrimary }}>This is my About Page!</p>
      <p style={{ color: theme.palette.neutralPrimary }}>This is my About Page!</p>
      <p style={{ color: theme.palette.neutralPrimary }}>This is my About Page!</p>
      <p style={{ color: theme.palette.neutralPrimary }}>This is my About Page!</p>
      <p style={{ color: theme.palette.neutralPrimary }}>This is my About Page!</p>
      <p style={{ color: theme.palette.neutralPrimary }}>This is my About Page!</p>
      <p style={{ color: theme.palette.neutralPrimary }}>This is my About Page!</p>
      <p style={{ color: theme.palette.neutralPrimary }}>This is my About Page!</p>
      <p style={{ color: theme.palette.neutralPrimary }}>This is my About Page!</p>
      <p style={{ color: theme.palette.neutralPrimary }}>This is my About Page!</p>
      <p style={{ color: theme.palette.neutralPrimary }}>This is my About Page!</p>
      <p style={{ color: theme.palette.neutralPrimary }}>This is my About Page!</p>
      <p style={{ color: theme.palette.neutralPrimary }}>This is my About Page!</p>
      <p style={{ color: theme.palette.neutralPrimary }}>This is my About Page!</p>
      <p style={{ color: theme.palette.neutralPrimary }}>This is my About Page!</p>
      <p style={{ color: theme.palette.neutralPrimary }}>This is my About Page!</p>
      <p style={{ color: theme.palette.neutralPrimary }}>This is my About Page!</p>
      <p style={{ color: theme.palette.neutralPrimary }}>This is my About Page!</p>
      <p style={{ color: theme.palette.neutralPrimary }}>This is my About Page!</p>
      <p style={{ color: theme.palette.neutralPrimary }}>This is my About Page!</p>
      <p style={{ color: theme.palette.neutralPrimary }}>This is my About Page!</p>
      <p style={{ color: theme.palette.neutralPrimary }}>This is my About Page!</p>
      <p style={{ color: theme.palette.neutralPrimary }}>This is my About Page!</p>
      <p style={{ color: theme.palette.neutralPrimary }}>This is my About Page!</p>
      <p style={{ color: theme.palette.neutralPrimary }}>This is my About Page!</p>
      <p style={{ color: theme.palette.neutralPrimary }}>This is my About Page!</p>
      <p style={{ color: theme.palette.neutralPrimary }}>This is my About Page!</p>
      <p style={{ color: theme.palette.neutralPrimary }}>This is my About Page!</p>
      <p style={{ color: theme.palette.neutralPrimary }}>This is my About Page!</p>
      <p style={{ color: theme.palette.neutralPrimary }}>This is my About Page!</p>
      <p style={{ color: theme.palette.neutralPrimary }}>This is my About Page!</p>
      <p style={{ color: theme.palette.neutralPrimary }}>This is my About Page!</p>
      <p style={{ color: theme.palette.neutralPrimary }}>This is my About Page!</p>
    </>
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
