import React from 'react';
import { useAppTheme } from '../../theme/ThemeProvider';
import {
  useDeviceOrientation,
  useIsMobile,
} from '../../theme/hooks/useMediaQuery';
import { useUserPreferencesStore } from '../../store/store-specs/userPreferencesStore';
import {
  GridContainer,
  ViewportGrid,
} from '../../theme/layouts/grid-components';
import { FluentButton } from '../../theme/components/button/button';

const HomeContent: React.FC<{ isMobile: boolean }> = ({ isMobile }) => {
  const { theme } = useAppTheme();
  const orientation = useDeviceOrientation();
  const [showDivider, setShowDivider] = React.useState(true);
  const [showHeader, setShowHeader] = React.useState(true);
  const [showSubHeader, setShowSubHeader] = React.useState(true);

  const tidycalButton = () => {
    const url = 'https://tidycal.com/terencewaters';
    window.open(url, '_blank');
  };

  // React.useEffect(() => {
  //   setTimeout(() => {
  //     setShowDivider(true);
  //     setShowHeader(true);
  //     setShowSubHeader(true);
  //   }, 500);
  // }, []);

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

  return (
    <GridContainer
      display='flex'
      flexDirection='column'
      alignItems='center'
      justifyContent={orientation === 'portrait' ? 'flex-end' : 'center'}
      padding={
        orientation === 'portrait' ? theme.spacing.s : `0 ${theme.spacing.l}`
      }
      containerQuery={{
        minWidth: `${orientation === 'portrait' ? 90 : 40}cqi`,
        maxWidth: `${orientation === 'portrait' ? 95 : 50}cqi`,
        minHeight: '10cqi',
        maxHeight: '90cqi',
      }}
      containerType='inline-size'
      containerName='home-container'
      style={{
        textAlign: 'center',
        width: '100%',
        height: '95vh',
        justifyContent: 'center',
        transform: `${orientation !== 'square'} && translateY(-5vh)`,
        ...(orientation === 'portrait' && {
          maxWidth: '450px',
          margin: '0 auto',
        }),
      }}
    >
      {showHeader && (
        <>
          <h2
            style={{
              ...theme.typography.fonts.homeH3,
              color: theme.palette.neutralLighterAlt,
              marginBottom: 0,
              ...(orientation === 'portrait' && {
                fontSize: 'clamp(1.5rem, 4cqi, 2rem)',
              }),
              ...(orientation === 'square' && {
                fontSize: 'clamp(2rem, 6cqi, 3rem)',
              }),
              ...(orientation === 'landscape' && {
                fontSize: 'clamp(2.5rem, 3cqi, 3.5rem)',
              }),
            }}
          >
            hi! my name is
          </h2>
          <h1
            style={{
              ...theme.typography.fonts.h1,
              color: theme.palette.neutralLighterAlt,
              marginBottom: theme.spacing.s,
              fontSize: theme.typography.fonts.h1.fontSize,
              textShadow: theme.typography.textShadows.textBig,
              ...(orientation === 'portrait' && {
                fontSize: 'clamp(2.5rem, 8cqi, 4rem)',
              }),
              ...(orientation === 'square' && {
                fontSize: 'clamp(4rem, 12cqi, 6rem)',
              }),
              ...(orientation === 'landscape' && {
                fontSize: 'clamp(4rem, 8cqi, 6rem)',
              }),
            }}
          >
            terence waters
          </h1>
        </>
      )}

      {showDivider && (
        <hr
          style={{
            width: '95%',
            height: orientation === 'portrait' ? '1px' : '2px',
            color: theme.palette.themePrimary,
            backgroundColor: theme.palette.themePrimary,
            margin: 0,
            opacity: 1,
            boxShadow: `0 0 1px ${theme.palette.neutralPrimary}`,
          }}
        />
      )}

      {showSubHeader && (
        <>
          <div
            style={{
              marginTop: theme.spacing.m,
              marginBottom: theme.spacing.l,
            }}
          >
            <h2
              style={{
                color: theme.palette.themeSecondary,
                ...theme.typography.fonts.homeH3,
                lineHeight: theme.typography.lineHeights.tight,
                fontWeight: theme.typography.fontWeights.extraLight,
                fontSize: theme.typography.fonts.homeH3.fontSize,
                ...(orientation === 'portrait' && {
                  fontSize: 'clamp(1.5rem, 4cqi, 2rem)',
                }),
                ...(orientation === 'square' && {
                  fontSize: 'clamp(2rem, 6cqi, 3rem)',
                }),
                ...(orientation === 'landscape' && {
                  fontSize: 'clamp(2.5rem, 3cqi, 3.5rem)',
                }),
              }}
            >
              <HighlightText text='ui/ux' /> designer
              <br />
              <HighlightText text='web' /> developer <br />
              <HighlightText text='personal' /> trainer &amp;{' '}
              <HighlightText text='mentor' />
            </h2>
          </div>
          <FluentButton
            variant='primary'
            onClick={tidycalButton}
            style={{ width: '100%' }}
          >
            Hire me!
          </FluentButton>
        </>
      )}
    </GridContainer>
  );
};

export const Home: React.FC = () => {
  const { preferences } = useUserPreferencesStore();
  const { theme, setThemeMode } = useAppTheme();
  const orientation = useDeviceOrientation();
  const isMobile = useIsMobile();
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    setIsLoading(false);
  }, []);

  // Ensure dark theme when using background image two
  React.useEffect(() => {
    if (preferences.backgroundImage === 'two' && theme.themeMode === 'light') {
      setThemeMode('dark');
    }
  }, [preferences.backgroundImage, theme.themeMode, setThemeMode]);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <ViewportGrid
      leftChildren={
        preferences.backgroundImage === 'one' ? (
          orientation !== 'portrait' ? (
            <HomeContent isMobile={isMobile} />
          ) : (
            ' '
          )
        ) : (
          ' '
        )
      }
      rightChildren={
        preferences.backgroundImage === 'two' || orientation === 'portrait' ? (
          <HomeContent isMobile={isMobile} />
        ) : (
          ' '
        )
      }
      isHomePage={true}
      respectLayoutPreference={true}
      backgroundImage={preferences.backgroundImage}
    />
  );
};

export default Home;
