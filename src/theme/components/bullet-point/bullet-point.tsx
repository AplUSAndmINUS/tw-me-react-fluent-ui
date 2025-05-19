import React from 'react';

import { useAppTheme } from '../../hooks/useAppTheme';
import { Container } from '../../../theme/layouts/Container';
import { Typography } from '../../../theme/components/typography/typography';

export const BulletPoint: React.FC = () => {
  const { theme } = useAppTheme();

  return (
    <Container
      display='grid'
      gap='0.25rem'
      padding='1rem 0.5rem'
      alignItems='center'
      gridTemplateColumns='1fr 2fr'
    >
      <svg
        width='50'
        height='50'
        viewBox='0 0 50 50'
        xmlns='http://www.w3.org/2000/svg'
      >
        <circle
          r='25'
          cx='25'
          cy='25'
          style={{
            fill: theme.palette.themePrimary,
          }}
        />
      </svg>
      <Typography variant='p'>
        This is a bullet point that can be used to highlight important
        information. It can be used in various sections of the application, such
        as the About page, to provide a quick overview of key points.
      </Typography>
    </Container>
  );
};

export default BulletPoint;
