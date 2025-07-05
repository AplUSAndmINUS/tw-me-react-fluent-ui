import React from 'react';
import { mergeStyles } from '@fluentui/react';
import { useAppTheme } from '../../../hooks/useAppTheme';

export interface BaseCardProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  style?: React.CSSProperties;
  elevation?: 'low' | 'medium' | 'high';
  interactive?: boolean;
  selected?: boolean;
}

export const BaseCard: React.FC<BaseCardProps> = ({
  children,
  onClick,
  className = '',
  style,
  elevation = 'medium',
  interactive = true,
  selected = false,
}) => {
  const { theme } = useAppTheme();

  const getElevation = (level: 'low' | 'medium' | 'high') => {
    switch (level) {
      case 'low':
        return theme.effects.elevation4;
      case 'medium':
        return theme.effects.elevation8;
      case 'high':
        return theme.effects.elevation16;
      default:
        return theme.effects.elevation8;
    }
  };

  const baseCardClass = mergeStyles({
    backgroundColor: theme.palette.white,
    borderRadius: 0, // Hard edges as requested
    boxShadow: getElevation(elevation),
    border: selected ? `2px solid ${theme.palette.themePrimary}` : 'none',
    overflow: 'hidden',
    position: 'relative',
    cursor: interactive && onClick ? 'pointer' : 'default',
    transition: 'all 0.2s ease-in-out',
    selectors: {
      '&:hover':
        interactive && onClick
          ? {
              boxShadow: theme.effects.elevation16,
              transform: 'translateY(-2px)',
            }
          : {},
      '&:active':
        interactive && onClick
          ? {
              transform: 'translateY(0)',
              boxShadow: getElevation(elevation),
            }
          : {},
    },
  });

  const combinedClassName = `${baseCardClass} ${className}`;

  return (
    <div
      className={combinedClassName}
      onClick={onClick}
      style={style}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
    >
      {children}
    </div>
  );
};

export default BaseCard;
