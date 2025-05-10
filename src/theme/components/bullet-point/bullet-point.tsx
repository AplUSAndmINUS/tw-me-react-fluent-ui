import React from 'react';

import { useAppTheme } from '../../hooks/useAppTheme';
import { Container } from '../../../theme/layouts/Container';
import { Typography } from '../../../theme/components/typography/typography';

interface BulletPointProps {
  name: string;
  description: string;
}

export const BulletPoint: React.FC<BulletPointProps> = ({
  name,
  description,
}) => {
  const { theme } = useAppTheme();

  return (
    <Container
      display='flex'
      alignItems='flex-start'
      gap={theme.spacing.m}
      padding='1rem 0.5rem'
    >
      <div style={{ flexShrink: 0 }}>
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
      </div>
      <Container
        display='flex'
        flexDirection='column'
        alignItems='flex-start'
        gap={theme.spacing.xs}
        style={{ flexGrow: 1 }}
      >
        <Typography
          variant='h3'
          textAlign='left'
          color={theme.palette.neutralPrimary}
        >
          {name}
        </Typography>
        <Typography
          variant='p'
          textAlign='left'
          color={theme.palette.neutralPrimary}
        >
          {description}
        </Typography>
      </Container>
    </Container>
  );
};

export default BulletPoint;
