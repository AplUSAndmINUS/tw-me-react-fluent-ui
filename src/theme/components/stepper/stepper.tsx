import React from 'react';

import { useAppTheme } from '../../hooks/useAppTheme';
import { Container } from '../../layouts/Container';
import { FluentIcon } from '../fluent-icon/fluent-icon';
import { Typography } from '../typography/typography';
import { useDeviceType } from '../../hooks/useMediaQuery';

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
  const { deviceType } = useDeviceType();

  return (
    <Container
      display='flex'
      flexDirection='row'
      alignItems='center'
      justifyContent='space-around'
    >
      {steps.map((step, idx) => (
        <React.Fragment key={step.label + idx}>
          <Container
            display='flex'
            flexDirection='column'
            alignItems='center'
            justifyContent='center'
            minWidth='80px'
            maxWidth='120px'
            padding='0'
          >
            <FluentIcon
              color={theme.palette.themeSecondary}
              iconName={
                step.label === 'Complete' &&
                (step.currentStep || step.completed)
                  ? 'Checkmark'
                  : step.currentStep
                    ? 'CircleFill'
                    : step.completed
                      ? 'Checkmark'
                      : 'CircleRing'
              }
              size={
                deviceType === 'mobile' || deviceType === 'tablet'
                  ? 'small'
                  : 'medium'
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
              fontSize='clamp(0.65rem, 1vw, 0.95rem)'
              style={{ whiteSpace: 'nowrap' }}
            >
              {step.label}
            </Typography>
          </Container>
          {idx < steps.length - 1 && (
            <div
              style={{
                flex: 1,
                height: 2,
                background: theme.palette.themeSecondary,
                alignSelf: 'center',
              }}
            />
          )}
        </React.Fragment>
      ))}
    </Container>
  );
};

export default FluentStepper;
