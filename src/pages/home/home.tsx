import React from 'react';
import { useAppTheme } from '../../theme/ThemeProvider';
import { useIsMobile } from '../../theme/hooks/useMediaQuery';
import { useUserPreferencesStore } from '../../store/store-specs/userPreferencesStore';
import {
  GridContainer,
  ViewportGrid,
} from '../../theme/layouts/grid-components';
import { FluentButton } from '../../theme/components/button/button';

const HomeContent: React.FC<{ isMobile: boolean }> = ({ isMobile }) => {
  const { theme } = useAppTheme();
  const [showDivider, setShowDivider] = React.useState(false);
  const [showHeader, setShowHeader] = React.useState(false);
  const [showSubHeader, setShowSubHeader] = React.useState(false);

  const tidycalButton = () => {
    const url = 'https://tidycal.com/terencewaters';
    window.open(url, '_blank');
  };

  React.useEffect(() => {
    setTimeout(() => {
      setShowDivider(true);
      setShowHeader(true);
      setShowSubHeader(true);
    }, 500);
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

  return (
    <GridContainer
      display='flex'
      flexDirection='column'
      alignItems='center'
      justifyContent='center'
      padding={isMobile ? theme.spacing.l : theme.spacing.xxl}
      containerQuery={{
        minWidth: '40cqi',
        maxWidth: '50cqi',
        minHeight: '10cqi',
        maxHeight: '90cqi',
      }}
      containerType='inline-size'
      containerName='home-container'
      style={{
        textAlign: 'center',
        width: '100%',
        height: '100vh',
        justifyContent: 'center',
      }}
    >
      {showHeader && (
        <>
          <h2
            style={{
              color: theme.palette.neutralLighterAlt,
              ...theme.typography.fonts.homeH3,
              marginBottom: theme.spacing.m,
              fontSize: theme.typography.fonts.homeH3.fontSize,
            }}
          >
            hi! my name is
          </h2>
          <h1
            style={{
              color: theme.palette.neutralLighterAlt,
              ...theme.typography.fonts.h1,
              marginBottom: theme.spacing.l,
              fontSize: theme.typography.fonts.h1.fontSize,
              textShadow: theme.typography.textShadows.textBig,
            }}
          >
            terence waters
          </h1>
        </>
      )}

      {showDivider && (
        <div
          style={{
            width: '95%',
            height: '1px',
            backgroundColor: theme.palette.neutralTertiaryAlt,
            margin: `${theme.spacing.l} 0`,
          }}
        />
      )}

      {showSubHeader && (
        <>
          <div
            style={{
              marginTop: theme.spacing.l,
              marginBottom: theme.spacing.xl,
            }}
          >
            <h2
              style={{
                color: theme.palette.themeSecondary,
                ...theme.typography.fonts.homeH3,
                lineHeight: theme.typography.lineHeights.tight,
                fontWeight: theme.typography.fontWeights.extraLight,
                fontSize: theme.typography.fonts.homeH3.fontSize,
              }}
            >
              <HighlightText text='ui/ux' /> designer,
              <br />
              <HighlightText text='web' /> developer, <br />
              <HighlightText text='personal' /> trainer, &amp;{' '}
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
          <HomeContent isMobile={isMobile} />
        ) : (
          ' '
        )
      }
      rightChildren={
        preferences.backgroundImage === 'two' ? (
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
