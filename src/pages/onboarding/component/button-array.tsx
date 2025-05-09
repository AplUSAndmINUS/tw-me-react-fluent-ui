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
  return (
    <Container
      display='grid'
      gridTemplateRows='auto auto'
      gap='1rem'
      width='50%'
      margin='0 auto'
    >
      <Container
        display='grid'
        gridTemplateColumns='1fr 1fr'
        gap='1rem'
        width='100%'
        padding='0'
      >
        {showBackButton && (
          <FluentButton
            variant='primary'
            size='large'
            fullWidth // add fulWidth just to make sure the button is full width of the grid
            onClick={() => setViewWithTransition('layout')}
          >
            back{`: ${backButtonText}`}
          </FluentButton>
        )}
        {showNextButton && (
          <FluentButton
            variant='primary'
            size='large'
            fullWidth // add fulWidth just to make sure the button is full width of the grid
            onClick={() => setViewWithTransition('layout')}
          >
            next{`: ${nextButtonText}`}
          </FluentButton>
        )}
      </Container>
      {showSkipButton && <SkipButton skipOnboarding={skipOnboarding} />}
    </Container>
  );
};

export default ButtonArray;
