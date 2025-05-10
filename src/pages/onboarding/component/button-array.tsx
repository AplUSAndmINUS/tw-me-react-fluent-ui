import React from 'react';
import { useNavigate } from 'react-router-dom';

import { Container } from '../../../theme/layouts/Container';
import FluentButton from '../../../theme/components/button/button';
import SkipButton from './skip-button';
import { ROUTES } from '../../../routing/constants';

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

const onboardingRoutes = ROUTES.filter((route) => route.name === 'onboarding');
console.log('onboarding', onboardingRoutes);

// TODO: This is a temporary function to get the previous route
const getPreviousRoute = (current: string) => {
  switch (current) {
    case 'layout':
      return 'name';
    case 'font-size':
      return 'layout';
    case 'theme':
      return 'font-size';
    case 'accessibility':
      return 'theme';
    case 'complete':
      return 'accessibility';
    default:
      return 'name';
  }
};

// TODO: This is a temporary function to get the next route
const getNextRoute = (current: string) => {
  switch (current) {
    case 'welcome':
      return 'welcome';
    case 'name':
      return 'name';
    case 'layout':
      return 'layout';
    case 'font-size':
      return 'font-size';
    case 'theme':
      return 'theme';
    case 'accessibility':
      return 'accessibility';
    default:
      return 'name';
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
            onSkip
              ? onSkip
              : () =>
                  navigate(
                    onboardingRoutes?.find(
                      (child) => child.name === 'onboarding-skip'
                    )?.path ?? ''
                  )
          }
        />
      )}
      {showGoToHomeButton && (
        <FluentButton
          variant='primary'
          fullWidth
          size='large'
          onClick={() => navigate('/')}
        >
          Go to Homepage
        </FluentButton>
      )}
    </Container>
  );
};

export default ButtonArray;
