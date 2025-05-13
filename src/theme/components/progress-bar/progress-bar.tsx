import React from 'react';
import { ProgressIndicator, IProgressIndicatorStyles } from '@fluentui/react';

import { useAppTheme } from '../../hooks/useAppTheme';
interface ProgressBarProps {
  label: string;
  description?: string;
  manualCompleteRate?: number;
  intervalDelay?: number;
  intervalIncrement?: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  label,
  description = '',
  manualCompleteRate,
  intervalDelay = 1000,
  intervalIncrement = 1,
}) => {
  const [completeRate, setCompleteRate] = React.useState(0);
  const { theme } = useAppTheme();

  const customStyles: Partial<IProgressIndicatorStyles> = {
    root: {
      width: 'auto',
      fontFamily: theme.typography.fonts.h4.fontFamily,
      fontSize: theme.typography.fonts.h4.fontSize,
      padding: theme.spacing.l,
    },
    progressBar: {
      background: theme.palette.themePrimary,
      height: 6,
      borderRadius: 3,
    },
    itemProgress: {
      borderRadius: 3,
    },
    itemName: {
      fontSize: theme.typography.fonts.h4.fontSize,
      fontFamily: theme.typography.fonts.h4.fontFamily,
      padding: theme.spacing.s1,
    },
  };

  React.useEffect(() => {
    if (manualCompleteRate) {
      setCompleteRate(intervalIncrement * manualCompleteRate);
    } else {
      const interval = setInterval(() => {
        setCompleteRate(completeRate + 1);
      }, intervalDelay);
      return () => clearInterval(interval);
    }
  }, [completeRate, manualCompleteRate, intervalDelay, intervalIncrement]);

  return (
    <ProgressIndicator
      label={label}
      description={description}
      percentComplete={completeRate}
      styles={customStyles}
    />
  );
};

export default ProgressBar;
