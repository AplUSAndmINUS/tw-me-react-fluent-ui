import React from 'react';

import { useAppTheme } from '../../ThemeProvider';
import { Container } from '../../layouts/Container';
import { FluentIcon } from '../fluent-icon/fluent-icon';
import { Typography } from '../typography/typography';

interface StepperProps {
  steps: {
    label: string;
    description: string;
    completed: boolean;
  }[];
  currentStep?: number;
}

export const FluentStepper: React.FC<StepperProps> = ({
  steps,
  currentStep,
}) => {
  const { theme } = useAppTheme();

  return (
    <Container>
      {steps.map((step, idx) => (
        <Container key={step.label + idx}>
          <FluentIcon iconName={step.completed ? 'CheckMark' : 'CircleRing'} />
          <Typography variant='p'>{step.label}</Typography>
          {idx < steps.length - 1 && (
            <div
              style={{
                width: 40,
                height: 2,
                background: '#ccc',
                margin: '0 8px',
              }}
            />
          )}
        </Container>
      ))}
    </Container>
  );
};

export default FluentStepper;
