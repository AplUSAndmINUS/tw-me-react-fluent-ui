import React from 'react';

import { Container } from '../../../theme/layouts/Container';
import FluentButton from '../../../theme/components/button/button';
import { IExtendedTheme } from '../../../theme/theme';

interface ButtonArrayProps {
  backButtonText: string;
  nextButtonText: string;
  theme: IExtendedTheme;
  setViewWithTransition: (view: string) => void;
}

const ButtonArray: React.FC<ButtonArrayProps> = ({
  backButtonText,
  nextButtonText,
  theme,
  setViewWithTransition,
}) => {
  return (
    <Container display='flex' flexDirection='column' alignItems='center'>
      <FluentButton variant='primary' onClick={() => setViewWithTransition('layout')}>
        Back: {backButtonText}
      </FluentButton>
      <FluentButton
        variant='primary'
        onClick={() => setViewWithTransition('layout')}
      >
        Next: {nextButtonText}
      </FluentButton>
      <FluentButton
        variant='error'
        onClick={() => setViewWithTransition('layout')}
      >
        Skip and Go to Homepage
      </FluentButton>
    </Container>
  );
};

export default ButtonArray;

