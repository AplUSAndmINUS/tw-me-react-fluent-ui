import React from 'react';
import { ISliderStyles, Slider } from '@fluentui/react';

import { useAppTheme } from '../../../ThemeProvider';

interface SliderProps {
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (value: number) => void;
  styles?: Partial<ISliderStyles>;
}

export const FluentSlider: React.FC<SliderProps> = ({
  label,
  min,
  max,
  step,
  value,
  onChange,
  styles,
}) => {
  const { theme } = useAppTheme();

  const sliderStyles: Partial<ISliderStyles> = {
    root: {
      userSelect: 'none',
      fontFamily: theme.typography.fonts.body.fontFamily,
    },
    titleLabel: {
      color: theme.palette.neutralPrimary,
      fontFamily: theme.typography.fonts.body.fontFamily,
      fontSize: theme.typography.fontSizes.clamp4,
      fontWeight: theme.typography.fonts.medium.fontWeight,
      letterSpacing: theme.typography.letterSpacing.normal,
      lineHeight: theme.typography.lineHeights.tight,
      paddingTop: theme.spacing.xs,
      paddingBottom: theme.spacing.s,
      textTransform: 'lowercase' as const,
    },
    valueLabel: {
      display: 'none',
    },
    container: {
      backgroundColor: 'transparent',
      userSelect: 'none',
      selectors: {
        ':hover': {
          cursor: 'pointer',
        },
      },
    },
    slideBox: {
      userSelect: 'none',
      paddingLeft: 0,
      paddingRight: 0,
      selectors: {
        ':hover': {
          cursor: 'pointer',
        },
      },
    },
    line: {
      height: 4,
      borderRadius: 4,
      selectors: {
        ':hover': {
          cursor: 'pointer',
        },
      },
    },
    thumb: {
      borderWidth: 2,
      borderStyle: 'solid',
      borderColor: theme.palette.themePrimary,
      backgroundColor: theme.palette.white,
      zIndex: 4,
      width: 18,
      height: 18,
      cursor: 'grab',
      borderRadius: '50%',
      selectors: {
        ':hover': {
          backgroundColor: theme.palette.themeLighter,
          transition: 'transform 0.2s ease-in-out',
        },
        ':active': {
          cursor: 'grabbing',
          backgroundColor: theme.palette.themeLight,
        },
        ':focus': {
          borderColor: theme.palette.themeDarker,
          outline: 'none',
        },
      },
    },
    activeSection: {
      backgroundColor: theme.palette.themePrimary,
    },
    inactiveSection: {
      backgroundColor: theme.palette.neutralTertiary,
      opacity: 0.5,
    },
  };

  return (
    <Slider
      label={label}
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={onChange}
      styles={{ ...sliderStyles, ...styles }}
    />
  );
};

export default FluentSlider;
