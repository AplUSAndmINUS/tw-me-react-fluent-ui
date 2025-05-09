import React from 'react';

import { Container } from '../../../theme/layouts/Container';
import FluentButton from '../../../theme/components/button/button';
import SkipButton from './skip-button';

interface ButtonArrayProps {
  backButtonText: string;
  nextButtonText: string;
  setViewWithTransition: (view: string) => void;
  skipOnboarding: () => void;
}

const ButtonArray: React.FC<ButtonArrayProps> = ({
  backButtonText,
  nextButtonText,
  setViewWithTransition,
  skipOnboarding,
}) => {
  return (
    <Container display='flex' flexDirection='column' alignItems='center'>
      <Container display='flex' flexDirection='row' alignItems='center'>
        <FluentButton variant='primary' onClick={() => setViewWithTransition('layout')}>
          Back: {backButtonText}
        </FluentButton>
        <FluentButton
          variant='primary'
          onClick={() => setViewWithTransition('layout')}
        >
          Next: {nextButtonText}
        </FluentButton>
      </Container>
      <SkipButton skipOnboarding={skipOnboarding} />
    </Container>
  );
};

export default ButtonArray;

