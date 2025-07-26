import React from 'react';

import { useAppTheme } from '../../hooks/useAppTheme';
import { Container } from '../../layouts/Container';
import { FluentIcon } from '../fluent-icon/fluent-icon';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface BackButtonProps {
  navigate: () => void;
}

export const BackButton: React.FC<BackButtonProps> = ({ navigate }) => {
  const { theme } = useAppTheme();
  const shouldReduceMotion = useReducedMotion();

  return (
    <Container
      onClick={() => navigate()}
      style={{
        cursor: 'pointer',
        transform: 'translateX(-4px)',
        display: 'inline-block',
        transition: shouldReduceMotion ? 'none' : 'transform 0.2s ease-in-out',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateX(-8px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateX(-4px)';
      }}
    >
      <FluentIcon iconName='ChevronLeft' color={theme.palette.themePrimary} />
    </Container>
  );
};
