import React, { useState } from 'react';

import { useAppTheme } from '../../hooks/useAppTheme';
import { Container } from '../../../theme/layouts/Container';
import { Typography } from '../../../theme/components/typography/typography';

interface BulletPointProps {
  name: string;
  description: string;
  onClick?: () => void;
  isHoverable?: boolean;
}

export const BulletPoint: React.FC<BulletPointProps> = ({
  name,
  description,
  onClick,
  isHoverable = false,
}) => {
  const { theme } = useAppTheme();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Container
      display='flex'
      alignItems='flex-start'
      justifyContent='baseline'
      gap={theme.spacing.s}
      paddingLeft='0'
      paddingRight='0'
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        cursor: isHoverable ? 'pointer' : 'default',
        boxShadow: isHovered && isHoverable ? theme.shadows.card : 'none',
        padding: `${theme.spacing.s1} 0 ${theme.spacing.s1} ${theme.spacing.s}`,
        transition: 'all 0.2s ease-in-out',
        transform:
          isHovered && isHoverable ? 'translateY(-2px)' : 'translateY(0)',
      }}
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
          variant='h5'
          textAlign='left'
          color={theme.palette.themePrimary}
          fontWeight={600}
          fontSize={theme.typography.fontSizes.clamp5}
          noHyphens
        >
          {name}
        </Typography>
        <Typography
          variant='p'
          textAlign='left'
          color={theme.palette.neutralPrimary}
          noHyphens
        >
          {description}
        </Typography>
      </Container>
    </Container>
  );
};

export default BulletPoint;
