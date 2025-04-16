import React from 'react';
import { Stack, Text, mergeStyles } from '@fluentui/react';

import { useAppTheme } from '../../ThemeProvider';

interface PercentageBulletProps {
  isMobile: boolean;
  number: number;
  skillText: string;
}

export const PercentageBullet: React.FC<PercentageBulletProps> = ({
  isMobile,
  number,
  skillText,
}) => {
  const { fluentTheme } = useAppTheme();
  const circumference = 2 * Math.PI * 46;

  const getCircleColor = () => {
    if (number < 50) return fluentTheme.palette.red;
    if (number >= 50 && number < 80) return fluentTheme.palette.yellow;
    return fluentTheme.palette.themePrimary;
  };

  const containerClass = mergeStyles({
    maxWidth: !isMobile ? '150px' : '200px',
    marginLeft: !isMobile ? '16px' : '0',
  });

  const circleContainerClass = mergeStyles({
    width: '100px',
    height: '100px',
    position: 'relative',
    margin: '0',
  });

  const circleClass = mergeStyles({
    fill: 'none',
    stroke: getCircleColor(),
    strokeWidth: '5',
    strokeLinecap: 'round',
    strokeDasharray: circumference,
    strokeDashoffset: `calc(${100 - number}% * ${circumference} / 100)`,
    transition: 'stroke-dashoffset 0.5s',
  });

  const numberClass = mergeStyles({
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    fontSize: '2.75rem',
    margin: '0',
    padding: '0',
  });

  const textClass = mergeStyles({
    fontSize: '1.5rem',
    textAlign: 'center',
    marginTop: '8px',
  });

  return (
    <Stack
      className={containerClass}
      horizontalAlign='center'
      verticalAlign='center'
    >
      <Stack horizontalAlign='center' verticalAlign='center'>
        <div className={circleContainerClass}>
          <svg width='100' height='100'>
            <circle
              className={circleClass}
              cx='50'
              cy='50'
              r='47'
              transform='rotate(-100, 50, 50)'
            />
            <foreignObject x='0' y='0' width='100' height='100'>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '100%',
                }}
              >
                <Text className={numberClass}>{number}</Text>
              </div>
            </foreignObject>
          </svg>
        </div>
        <Text className={textClass}>{skillText}</Text>
      </Stack>
    </Stack>
  );
};

export default PercentageBullet;
