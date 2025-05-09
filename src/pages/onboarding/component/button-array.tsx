import React from 'react';

import { Container } from '../../../theme/layouts/Container';
import FluentButton from '../../../theme/components/button/button';
import SkipButton from './skip-button';

interface ButtonArrayProps {
  showBackButton?: boolean;
  showNextButton?: boolean;
  showSkipButton?: boolean;
  backButtonText?: string;
  nextButtonText?: string;
  setViewWithTransition: (view: string) => void;
  skipOnboarding: () => void;
}

const ButtonArray: React.FC<ButtonArrayProps> = ({
  showBackButton = true,
  showNextButton = true,
  showSkipButton = true,
  backButtonText = 'Back',
  nextButtonText = 'Next',
  setViewWithTransition,
  skipOnboarding,
}) => {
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
            size='large'
            style={
              visibleButtons === 1 ? { gridColumn: '1 / span 2' } : undefined
            }
            onClick={() => setViewWithTransition('layout')}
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
            onClick={() => setViewWithTransition('layout')}
          >
            next{`: ${nextButtonText}`}
          </FluentButton>
        )}
      </div>
      {showSkipButton && <SkipButton skipOnboarding={skipOnboarding} />}
    </Container>
  );
};

export default ButtonArray;
