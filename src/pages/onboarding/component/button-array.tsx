import React from 'react';
import { useNavigate } from 'react-router-dom';

import { Container } from '../../../theme/layouts/Container';
import FluentButton from '../../../theme/components/button/button';
import SkipButton from './skip-button';
import { ROUTE_PATHS } from '../../../routing/routes';

interface ButtonArrayProps {
  showBackButton?: boolean;
  showNextButton?: boolean;
  showSkipButton?: boolean;
  showGoToHomeButton?: boolean;
  backButtonText?: string;
  nextButtonText?: string;
  currentView?: string;
  onNext?: () => void;
  onBack?: () => void;
  onSkip?: () => void;
}

const getNextRoute = (current: string) => {
  switch (current) {
    case 'welcome':
      return ROUTE_PATHS.onboardingName;
    case 'name':
      return ROUTE_PATHS.onboardingLayout;
    case 'layout':
      return ROUTE_PATHS.onboardingFontSize;
    case 'font-size':
      return ROUTE_PATHS.onboardingTheme;
    case 'theme':
      return ROUTE_PATHS.onboardingAccessibility;
    case 'accessibility':
      return ROUTE_PATHS.onboardingComplete;
    default:
      return ROUTE_PATHS.onboardingName;
  }
};

const getPreviousRoute = (current: string) => {
  switch (current) {
    case 'layout':
      return ROUTE_PATHS.onboardingName;
    case 'font-size':
      return ROUTE_PATHS.onboardingLayout;
    case 'theme':
      return ROUTE_PATHS.onboardingFontSize;
    case 'accessibility':
      return ROUTE_PATHS.onboardingTheme;
    case 'complete':
      return ROUTE_PATHS.onboardingAccessibility;
    default:
      return ROUTE_PATHS.onboardingName;
  }
};

const ButtonArray: React.FC<ButtonArrayProps> = ({
  showBackButton = true,
  showNextButton = true,
  showSkipButton = true,
  showGoToHomeButton = false,
  backButtonText = 'Back',
  nextButtonText = 'Next',
  currentView = 'name',
  onNext,
  onBack,
  onSkip,
}) => {
  const navigate = useNavigate();

  // Count how many buttons are visible
  const visibleButtons = [showBackButton, showNextButton].filter(
    Boolean
  ).length;

  return (
    <Container
      display='grid'
      gridTemplateRows='auto auto'
      gap='1rem'
      width='50%'
      margin='0 auto'
    >
      {/* Needed a manual div grid to make the buttons full width */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: visibleButtons === 2 ? '1fr 1fr' : '1fr',
          gap: '1rem',
          width: '100%',
          padding: '0',
        }}
      >
        {showBackButton && (
          <FluentButton
            variant='primary'
            isOutlined
            size='large'
            style={
              visibleButtons === 1 ? { gridColumn: '1 / span 2' } : undefined
            }
            onClick={
              onBack ? onBack : () => navigate(getPreviousRoute(currentView))
            }
          >
            back{`: ${backButtonText}`}
          </FluentButton>
        )}
        {showNextButton && (
          <FluentButton
            variant='primary'
            size='large'
            style={
              visibleButtons === 1 ? { gridColumn: '1 / span 2' } : undefined
            }
            onClick={
              onNext ? onNext : () => navigate(getNextRoute(currentView))
            }
          >
            next{`: ${nextButtonText}`}
          </FluentButton>
        )}
      </div>
      {showSkipButton && (
        <SkipButton
          skipOnboarding={
            onSkip ? onSkip : () => navigate(ROUTE_PATHS.onboardingSkip)
          }
        />
      )}
      {showGoToHomeButton && (
        <FluentButton
          variant='primary'
          fullWidth
          size='large'
          onClick={() => navigate(ROUTE_PATHS.home)}
        >
          Go to Homepage
        </FluentButton>
      )}
    </Container>
  );
};

export default ButtonArray;
