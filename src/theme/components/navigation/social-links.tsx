import React from 'react';

import { useAppTheme } from '../../ThemeProvider';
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
        <div key={item.url} style={{ position: 'relative' }}>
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
          </a>
        </div>
      ))}
    </div>
  );
};
