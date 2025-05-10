import React from 'react';
import { ProgressIndicator, IProgressIndicatorStyles } from '@fluentui/react';

interface ProgressBarProps {
  label: string;
  description: string;
  manualCompleteRate?: number;
  intervalDelay?: number;
  intervalIncrement?: number;
}

const customStyles: Partial<IProgressIndicatorStyles> = {
  progressBar: {
    background: '#1976d2', // Material UI blue
    height: 6,
    borderRadius: 3,
  },
  itemProgress: {
    borderRadius: 3,
  },
};

export const ProgressBar: React.FC<ProgressBarProps> = ({
  label,
  description,
  manualCompleteRate,
  intervalDelay = 1000,
  intervalIncrement = 1,
}) => {
  const [completeRate, setCompleteRate] = React.useState(0);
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
