import React from 'react';

import { useAppTheme } from '../../theme/ThemeProvider';
import {
  useDeviceOrientation,
  useIsMobile,
} from '../../theme/hooks/useMediaQuery';
import { useUserPreferencesStore } from '../../store/store-specs/userPreferencesStore';
import { ViewportGrid } from '../../theme/layouts/ViewportGrid';
import { LayoutGrid } from '../../theme/layouts/LayoutGrid';
import { FluentButton } from '../../theme/components/button/button';
import { Typography } from '../../theme/components/typography/typography';
import { useNavigationStore } from '../../store/store-specs/navigationStore';

export const UnderConstruction = () => {
  const { theme } = useAppTheme();
  const orientation = useDeviceOrientation();
  const { currentView } = useNavigationStore();

  return (
    <div>
      <h1
        style={{
          ...theme.typography.fonts.h1,
          color:
            currentView === 'home'
              ? theme.palette.neutralLighterAlt
              : theme.palette.themePrimary,
          marginBottom: `${orientation === 'mobile-landscape' ? theme.spacing.xxs : theme.spacing.s}`,
          ...(orientation === 'portrait' && {
            fontSize: 'clamp(2.5rem, 8cqi, 4rem)',
          }),
          ...(orientation === 'square' && {
            fontSize: 'clamp(4rem, 12cqi, 6rem)',
          }),
          ...(orientation === 'mobile-landscape' && {
            fontSize: 'clamp(2.5rem, 8cqi, 4rem)',
          }),
          ...(orientation === 'landscape' && {
            fontSize: 'clamp(4rem, 8cqi, 6rem)',
          }),
          textShadow: theme.typography.textShadows.textBig,
          textAlign: 'center',
          opacity: 1,
        }}
      >
        Thanks for <br />visiting!
      </h1>
      <h2
        style={{
          ...theme.typography.fonts.homeH3,
          color:
            currentView === 'home'
              ? theme.palette.neutralLighterAlt
              : theme.palette.neutralPrimary,
          marginBottom: 0,
          opacity: 1,
          ...(orientation === 'portrait' && {
            fontSize: 'clamp(1.5rem, 4cqi, 2rem)',
          }),
          ...(orientation === 'square' && {
            fontSize: 'clamp(2rem, 6cqi, 3rem)',
          }),
          ...(orientation === 'mobile-landscape' && {
            fontSize: 'clamp(1.5rem, 4cqi, 2rem)',
          }),
          ...(orientation === 'landscape' && {
            fontSize: 'clamp(2.5rem, 3cqi, 3.5rem)',
          }),
          textTransform: 'none',
          textAlign: 'center',
        }}
      >
        I'm currently working on this site.
        <br />
        Please check back soon! <br />
        My Linktree is in the menu.
      </h2>
    </div>
  );
};

const HomeContent: React.FC<{
  isMobile: boolean;
  isUnderConstruction: boolean;
}> = ({ isMobile, isUnderConstruction }) => {
  const { theme, themeMode } = useAppTheme();
  const orientation = useDeviceOrientation();
  const [animateDivider, setAnimateDivider] = React.useState(false);
  const [animateHeader, setAnimateHeader] = React.useState(false);
  const [animateSubHeader, setAnimateSubHeader] = React.useState(false);
  const [animateSubHeaderLines, setAnimateSubHeaderLines] = React.useState([
    false,
    false,
    false,
  ]);

  const tidycalButton = () => {
    const url = 'https://bookings.terencewaters.com';
    window.open(url, '_blank');
  };

  React.useEffect(() => {
    // First line animation
    setTimeout(() => {
      setAnimateHeader(true);
    }, 300);

    // Name and HR animation
    setTimeout(() => {
      setAnimateHeader(true);
      setAnimateDivider(true);
    }, 800);

    // Subheader lines animations
    setTimeout(() => {
      setAnimateSubHeader(true);
      setAnimateSubHeaderLines([true, false, false]);
    }, 2000);

    setTimeout(() => {
      setAnimateSubHeaderLines([true, true, false]);
    }, 2500);

    setTimeout(() => {
      setAnimateSubHeaderLines([true, true, true]);
    }, 3000);
  }, []);

  const HighlightText = ({ text }: { text: string }) => (
    <span
      style={{
        color: theme.palette.white,
        fontWeight: theme.typography.fontWeights.extraLight,
      }}
    >
      {text}
    </span>
  );

  const animationStyles = {
    fadeIn: {
      animation: 'fadeIn 0.4s ease-in-out forwards',
    },
    slideInRight: {
      animation: 'slideInRight 0.4s ease-in-out forwards',
    },
    slideInDown: {
      animation: 'slideInDown 0.4s ease-in-out forwards',
    },
    slideInUp: {
      animation: 'slideInUp 0.4s ease-in-out forwards',
    },
    drawLine: {
      transform: 'scaleX(0)',
      transformOrigin: 'left',
      animation: 'drawLine 0.4s ease-in-out forwards',
    },
  };

  return (
    <LayoutGrid
      display='flex'
      flexDirection='column'
      alignItems='center'
      justifyContent='center'
      padding={
        orientation === 'portrait' ? theme.spacing.s : `0 ${theme.spacing.l}`
      }
      containerQuery={{
        minWidth: `${orientation === 'portrait' ? 90 : orientation === 'mobile-landscape' ? 80 : 40}cqi`,
        maxWidth: `${orientation === 'portrait' ? 95 : orientation === 'mobile-landscape' ? 85 : 50}cqi`,
        minHeight: '10cqi',
        maxHeight: `${orientation === 'mobile-landscape' ? '80cqi' : '90cqi'}`,
      }}
      containerType='inline-size'
      containerName='home-container'
      style={{
        textAlign: 'center',
        width: '100%',
        justifyContent: 'center',
        transform: `${orientation !== 'square'} && translateY(-5vh)`,
        ...(orientation === 'portrait' && {
          maxWidth: '450px',
          margin: '0 auto',
        }),
      }}
    >
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          @keyframes slideInRight {
            from { opacity: 0; transform: translateX(-20px); }
            to { opacity: 1; transform: translateX(0); }
          }
          @keyframes slideInDown {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes slideInUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes drawLine {
            from { transform: scaleX(0); }
            to { transform: scaleX(1); }
          }
        `}
      </style>
      {isUnderConstruction && <UnderConstruction />}

      {!isUnderConstruction && (
        <Typography
          variant='h2'
          style={{
            ...theme.typography.fonts.homeH3,
            color: theme.palette.neutralLighterAlt,
            marginBottom: 0,
            opacity: 0,
            transform: 'translateX(-20px)',
            ...(animateHeader && animationStyles.slideInRight),
            ...(orientation === 'portrait' && {
              fontSize: 'clamp(1.5rem, 4cqi, 2rem)',
            }),
            ...(orientation === 'square' && {
              fontSize: 'clamp(2rem, 6cqi, 3rem)',
            }),
            ...(orientation === 'mobile-landscape' && {
              fontSize: 'clamp(1.5rem, 4cqi, 2rem)',
            }),
            ...(orientation === 'landscape' && {
              fontSize: 'clamp(2.5rem, 3cqi, 3.5rem)',
            }),
          }}
        >
          hi! my name is
        </Typography>
      )}
      {!isUnderConstruction && (
        <Typography
          variant='h1'
          style={{
            ...theme.typography.fonts.h1,
            color: theme.palette.neutralLighterAlt,
            marginBottom: `${orientation === 'mobile-landscape' ? theme.spacing.xxs : theme.spacing.s}`,
            fontSize: theme.typography.fonts.h1.fontSize,
            textShadow: theme.typography.textShadows.textBig,
            opacity: 0,
            transform: 'translateX(-20px)',
            ...(animateHeader && {
              ...animationStyles.slideInRight,
              animationDelay: '0.5s',
            }),
            ...(orientation === 'portrait' && {
              fontSize: 'clamp(2.5rem, 8cqi, 4rem)',
            }),
            ...(orientation === 'square' && {
              fontSize: 'clamp(4rem, 12cqi, 6rem)',
            }),
            ...(orientation === 'mobile-landscape' && {
              fontSize: 'clamp(2.5rem, 8cqi, 4rem)',
            }),
            ...(orientation === 'landscape' && {
              fontSize: 'clamp(4rem, 8cqi, 6rem)',
            }),
          }}
        >
          terence waters
        </Typography>
      )}

      {!isUnderConstruction && (
        <hr
          style={{
            width: '95%',
            height:
              orientation === 'portrait' || orientation === 'mobile-landscape'
                ? '1px'
                : '2px',
            color: theme.palette.themePrimary,
            backgroundColor: theme.palette.themePrimary,
            margin: 0,
            opacity: 1,
            boxShadow: `0 0 1px ${theme.palette.neutralPrimary}`,
            transform: 'scaleX(0)',
            transformOrigin: 'left',
            ...(animateDivider && animationStyles.drawLine),
          }}
        />
      )}

      {!isUnderConstruction && (
        <div
          style={{
            marginTop: `${orientation === 'mobile-landscape' ? theme.spacing.xxs : theme.spacing.m}`,
            marginBottom: `${orientation === 'mobile-landscape' ? theme.spacing.xxs : theme.spacing.l}`,
          }}
        >
          <Typography
            variant='h3'
            style={{
              color:
                themeMode === 'grayscale'
                  ? theme.palette.neutralTertiary
                  : theme.palette.themeSecondary,
              ...theme.typography.fonts.homeH3,
              lineHeight: theme.typography.lineHeights.tight,
              fontWeight: theme.typography.fontWeights.extraLight,
              fontSize: theme.typography.fonts.homeH3.fontSize,
              ...(orientation === 'portrait' && {
                fontSize: 'clamp(2rem, 4cqi, 3rem)',
              }),
              ...(orientation === 'square' && {
                fontSize: 'clamp(2rem, 6cqi, 3rem)',
              }),
              ...(orientation === 'mobile-landscape' && {
                fontSize: 'clamp(2rem, 4cqi, 3rem)',
              }),
              ...(orientation === 'landscape' && {
                fontSize: 'clamp(2.5rem, 3cqi, 3.5rem)',
              }),
            }}
          >
            <div
              style={{
                opacity: 0,
                transform: 'translateY(-10px)',
                ...(animateSubHeaderLines[0] && animationStyles.slideInDown),
              }}
            >
              <HighlightText text='ui/ux' /> designer
            </div>
            <div
              style={{
                opacity: 0,
                transform: 'translateY(-10px)',
                ...(animateSubHeaderLines[1] && animationStyles.slideInDown),
              }}
            >
              <HighlightText text='web' /> developer
            </div>
            <div
              style={{
                opacity: 0,
                transform: 'translateY(-10px)',
                ...(animateSubHeaderLines[2] && animationStyles.slideInDown),
              }}
            >
              <HighlightText text='personal' /> trainer
              <HighlightText text=' & ' /> mentor
            </div>
          </Typography>
        </div>
      )}
      {!isUnderConstruction && (
        <FluentButton
          variant='primary'
          onClick={tidycalButton}
          style={{
            width: '100%',
            opacity: 0,
            transform: 'translateY(20px)',
            fontSize: `${orientation === 'mobile-landscape'} ? theme.typography.fonts.h6.fontSize : theme.typography.fonts.h3.fontSize}`,
            ...(animateSubHeader && {
              animation: 'slideInUp 0.4s ease-in-out forwards',
              animationDelay: '1.5s',
            }),
            ...(orientation === 'portrait' && {
              fontSize: 'clamp(1.2rem, 3.2cqi, 1.8rem)',
            }),
            ...(orientation === 'square' && {
              fontSize: 'clamp(1.5rem, 3.7cqi, 2rem)',
            }),
            ...(orientation === 'landscape' && {
              fontSize: 'clamp(1.8rem, 2.2cqi, 2.5rem)',
            }),
            ...(orientation === 'mobile-landscape' && {
              fontSize: 'clamp(1.2rem, 3.2cqi, 1.8rem)',
            }),
          }}
        >
          Hire me!
        </FluentButton>
      )}
    </LayoutGrid>
  );
};

export const Home: React.FC<{ isUnderConstruction?: boolean }> = ({
  isUnderConstruction = false,
}) => {
  const { preferences } = useUserPreferencesStore();
  const isMobile = useIsMobile();
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <ViewportGrid
      leftChildren={
        <HomeContent
          isMobile={isMobile}
          isUnderConstruction={isUnderConstruction}
        />
      }
      rightChildren={
        <HomeContent
          isMobile={isMobile}
          isUnderConstruction={isUnderConstruction}
        />
      }
      isHomePage={true}
      respectLayoutPreference={true}
      backgroundImage={preferences.backgroundImage as 'one' | 'two'}
    />
  );
};

export default Home;
