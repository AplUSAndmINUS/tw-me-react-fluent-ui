import React from 'react';

import { useAppTheme } from '../../hooks/useAppTheme';
import { Container } from '../../layouts/Container';
import { FluentIcon } from '../fluent-icon/fluent-icon';
import { Typography } from '../typography/typography';

interface StepperProps {
  steps: {
    label: string;
    description: string;
    completed: boolean;
    currentStep?: boolean;
  }[];
  currentStep?: number;
}

const FluentStepper: React.FC<StepperProps> = ({ steps, currentStep }) => {
  const { theme } = useAppTheme();

  return (
    <Container
      display='flex'
      flexDirection='row'
      alignItems='center'
      justifyContent='space-around'
    >
      {steps.map((step, idx) => (
        <Container
          key={step.label + idx}
          display='flex'
          flexDirection='column'
          alignItems='center'
          justifyContent='center'
        >
          <FluentIcon
            color={theme.palette.themeSecondary}
            iconName={
              step.label === 'Complete' && (step.currentStep || step.completed)
                ? 'Checkmark'
                : step.currentStep
                  ? 'CircleFill'
                  : step.completed
                    ? 'Checkmark'
                    : 'CircleRing'
            }
          />
          <Typography
            textAlign='center'
            marginTop='0.5rem'
            color={
              theme.themeMode === 'high-contrast'
                ? theme.semanticColors.successIcon
                : theme.palette.themePrimary
            }
            variant='h6'
          >
            {step.label}
          </Typography>
          {idx < steps.length && (
            <div
              style={{
                width: '90%',
                height: 2,
                background: theme.palette.themeSecondary,
                marginTop: '0.5rem',
              }}
            />
          )}
        </Container>
      ))}
    </Container>
  );
};

export default FluentStepper;
