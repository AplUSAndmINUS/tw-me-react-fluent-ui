import React from 'react';

import { useAppTheme } from '../../hooks/useAppTheme';
import { useMultiHoverState } from '../../hooks/useHoverState';
import { FluentIcon } from '../fluent-icon/fluent-icon';
import { getSocialIcons } from '../../../services/constants/social-icons';

export const SocialLinks: React.FC = () => {
  const { theme } = useAppTheme();
  const { isHovered: isSocialHovered, getHoverProps: getSocialHoverProps } =
    useMultiHoverState();

  const styles = {
    footer: {
      display: 'flex',
      flexDirection: 'row' as const,
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '1rem',
      padding: 'clamp(1rem, 2vh, 2rem)',
      backgroundColor:
        theme.gradients[theme.isInverted ? 'dark' : 'light'].menu,
      borderTop: `1px solid ${theme.palette.themeSecondary}`,
      width: '100%',
      flexShrink: 0,
    },
  };

  return (
    <div style={styles.footer}>
      {getSocialIcons().map((item) => (
        <div style={{ position: 'relative' }} key={item.url}>
          <a
            href={item.url}
            target='_blank'
            rel='noreferrer'
            {...getSocialHoverProps(item.url)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '24px',
              height: '24px',
            }}
          >
            {typeof item.iconName === 'string' ? (
              <FluentIcon
                iconName={item.iconName}
                size='medium'
                color={theme.palette.themePrimary}
                style={{
                  transform: `scale(${isSocialHovered(item.url) ? 1.15 : 1})`,
                  transition: 'transform 0.3s ease-in-out',
                }}
              />
            ) : (
              React.isValidElement(item.iconName) &&
              React.cloneElement(item.iconName as React.ReactElement<any>, {
                style: {
                  transform: `scale(${isSocialHovered(item.url) ? 1.15 : 1})`,
                  transition: 'transform 0.3s ease-in-out',
                },
              })
            )}
            {/* Social link tooltip */}
            <span
              style={{
                position: 'absolute',
                top: '100%',
                left: '50%',
                transform: 'translateX(-50%)',
                opacity: isSocialHovered(item.url) ? 1 : 0,
                visibility: isSocialHovered(item.url) ? 'visible' : 'hidden',
                transition:
                  'opacity 0.2s ease-in-out, visibility 0.2s ease-in-out',
                fontSize: theme.typography.fontSizes.clamp3,
                letterSpacing: theme.typography.letterSpacing.tight,
                fontWeight: theme.typography.fontWeights.semiBold,
                color: theme.palette.themePrimary,
                textTransform: 'lowercase',
                backgroundColor:
                  theme.themeMode === 'high-contrast'
                    ? theme.palette.black
                    : 'transparent',
                padding: theme.themeMode === 'high-contrast' ? '4px 8px' : '0',
                marginTop: '4px',
                whiteSpace: 'nowrap',
              }}
            >
              {item.tooltip}
            </span>
          </a>
        </div>
      ))}
    </div>
  );
};
