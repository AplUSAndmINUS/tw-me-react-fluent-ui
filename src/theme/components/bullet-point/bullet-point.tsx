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
      justifyContent='baseline'
      gap={theme.spacing.s}
      paddingLeft='0'
      paddingRight='0'
    >
      <div
        style={{ flexShrink: 0, marginTop: '0.25rem', padding: '0 !important' }}
      >
        <svg
          width='24'
          height='24'
          viewBox='0 0 24 24'
          xmlns='http://www.w3.org/2000/svg'
        >
          <circle
            r='12'
            cx='12'
            cy='12'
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
        paddingLeft='0'
        paddingRight='0'
        style={{ flexGrow: 1 }}
      >
        <Typography
          variant='h3'
          textAlign='left'
          color={theme.palette.themePrimary}
          fontWeight={600}
          fontSize={theme.typography.fontSizes.clamp5}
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
