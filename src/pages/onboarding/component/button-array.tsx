import React from 'react';

import { Container } from '../../../theme/layouts/Container';
import FluentButton from '../../../theme/components/button/button';
import SkipButton from './skip-button';
import { useNavigationStore } from '../../../store/store-specs/navigationStore';

interface ButtonArrayProps {
  showBackButton?: boolean;
  showNextButton?: boolean;
  showSkipButton?: boolean;
  showGoToHomeButton?: boolean;
  backButtonText?: string;
  nextButtonText?: string;
  setViewWithTransition: (view: string) => void;
  skipOnboarding: () => void;
  currentView?: string;
}

const ButtonArray: React.FC<ButtonArrayProps> = ({
  showBackButton = true,
  showNextButton = true,
  showSkipButton = true,
  showGoToHomeButton = false,
  backButtonText = 'Back',
  nextButtonText = 'Next',
  setViewWithTransition,
  skipOnboarding,
  currentView = 'name',
}) => {
  // Count how many buttons are visible
  const visibleButtons = [showBackButton, showNextButton].filter(
    Boolean
  ).length;

  const navigate = useNavigationStore().navigateTo;

  const getNextView = (current: string) => {
    switch (current) {
      case 'name':
        return 'layout';
      case 'layout':
        return 'fontSize';
      case 'fontSize':
        return 'theme';
      case 'theme':
        return 'accessibility';
      case 'accessibility':
        return 'complete';
      default:
        return 'name';
    }
  };

  const getPreviousView = (current: string) => {
    switch (current) {
      case 'layout':
        return 'name';
      case 'fontSize':
        return 'layout';
      case 'theme':
        return 'fontSize';
      case 'accessibility':
        return 'theme';
      case 'complete':
        return 'accessibility';
      default:
        return 'name';
    }
  };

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
            onClick={() => setViewWithTransition(getPreviousView(currentView))}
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
            onClick={() => setViewWithTransition(getNextView(currentView))}
          >
            next{`: ${nextButtonText}`}
          </FluentButton>
        )}
      </div>
      {showSkipButton && <SkipButton skipOnboarding={skipOnboarding} />}
      {showGoToHomeButton && (
        <FluentButton
          variant='primary'
          fullWidth
          size='large'
          onClick={() => navigate('home')}
        >
          Go to Homepage
        </FluentButton>
      )}
    </Container>
  );
};

export default ButtonArray;
