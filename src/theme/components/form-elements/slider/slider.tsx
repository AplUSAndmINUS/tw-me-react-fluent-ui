import React from 'react';
import { ISliderStyles, Slider } from '@fluentui/react';
import { useAppTheme } from '@/theme/ThemeProvider';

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
      width: '100%',
      userSelect: 'none',
      fontFamily: theme.typography.fonts.body.fontFamily,
    },
    titleLabel: {
      fontFamily: theme.typography.fonts.body.fontFamily,
      fontSize: theme.typography.fontSizes.clamp2,
      fontWeight: theme.typography.fontWeights.medium as 500,
      letterSpacing: theme.typography.letterSpacing.normal,
      lineHeight: theme.typography.lineHeights.tight,
      paddingBottom: theme.spacing.s,
      textTransform: 'lowercase' as const,
    },
    valueLabel: {
      fontFamily: theme.typography.fonts.body.fontFamily,
      fontSize: theme.typography.fontSizes.clamp3,
      fontWeight: theme.typography.fontWeights.regular as 400,
      color: theme.palette.neutralPrimary,
      textTransform: 'lowercase' as const,
    },
    lineContainer: {
      padding: theme.spacing.s,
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
      backgroundColor: theme.palette.neutralLight,
      width: 24,
      height: 24,
      cursor: 'grab',
      selectors: {
        ':hover': {
          backgroundColor: theme.palette.themeLighter,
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
