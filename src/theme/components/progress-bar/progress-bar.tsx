import React from 'react';
import { ProgressIndicator } from '@fluentui/react';

interface ProgressBarProps {
  label: string;
  description: string;
  manualCompleteRate?: number;
  intervalDelay?: number;
  intervalIncrement?: number;
}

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
    />
  );
};

export default ProgressBar;
