import React from 'react';
import { ISliderStyles, Slider } from '@fluentui/react';

import { useAppTheme } from '../../../ThemeProvider';
import { useThemeColor } from '../../../hooks/useThemeColor';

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
  const { getThemedBackgroundColor, getThemedTextColor } = useThemeColor();

  const sliderStyles: Partial<ISliderStyles> = {
    root: {
      userSelect: 'none',
      fontFamily: theme.typography.fonts.body.fontFamily,
    },
    titleLabel: {
      color: theme.palette.neutralPrimary,
      fontFamily: theme.typography.fonts.body.fontFamily,
      fontSize: theme.typography.fontSizes.clamp4,
      fontWeight: theme.typography.fontWeights.regular as 400,
      letterSpacing: theme.typography.letterSpacing.normal,
      lineHeight: theme.typography.lineHeights.normal,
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
    },
    slideBox: {
      userSelect: 'none',
      paddingLeft: 0,
      paddingRight: 0,
      selectors: {
        ':hover': {
          cursor: 'pointer',
          '.ms-Slider-active': {
            backgroundColor:
              theme.themeMode === 'grayscale'
                ? theme.palette.neutralPrimary
                : getThemedBackgroundColor(),
          },
          '.ms-Slider-inactive': {
            backgroundColor:
              theme.themeMode === 'grayscale'
                ? 'rgb(200, 200, 200)'
                : theme.palette.neutralTertiaryAlt,
          },
          '.ms-Slider-thumb': {
            borderColor:
              theme.themeMode === 'grayscale'
                ? theme.palette.neutralPrimary
                : getThemedTextColor(),
          },
        },
      },
    },
    line: {
      height: 4,
      borderRadius: 4,
      selectors: {
        ':hover': {
          cursor: 'pointer',
          backgroundColor: getThemedBackgroundColor(),
        },
      },
    },
    thumb: {
      borderWidth: 2,
      borderStyle: 'solid',
      borderColor: getThemedTextColor(),
      backgroundColor: theme.palette.white,
      width: 20,
      height: 20,
      zIndex: 4,
      borderRadius: '50%',
      cursor: 'grab',
      transition: 'all 0.2s ease-in-out',
      selectors: {
        ':hover': {
          borderColor:
            theme.themeMode === 'grayscale'
              ? theme.palette.neutralPrimary
              : theme.palette.themePrimary,
          backgroundColor:
            theme.themeMode === 'grayscale'
              ? theme.palette.white
              : getThemedBackgroundColor(),
        },
        ':active': {
          cursor: 'grabbing',
          backgroundColor:
            theme.themeMode === 'high-contrast'
              ? theme.palette.white
              : theme.palette.themeLight,
        },
        ':focus': {
          borderColor: theme.palette.themeDarker,
          boxShadow: `0 0 0 2px ${theme.palette.themeLighter}`,
          outline: 'none',
        },
      },
    },
    activeSection: {
      backgroundColor:
        theme.themeMode === 'grayscale'
          ? theme.palette.neutralPrimary
          : getThemedBackgroundColor(),
      transition: 'background-color 0.2s ease-in-out',
      ':hover': {
        backgroundColor: getThemedBackgroundColor(),
      },
    },
    inactiveSection: {
      backgroundColor:
        theme.themeMode === 'high-contrast'
          ? theme.palette.white
          : theme.palette.neutralTertiaryAlt,
      transition: 'background-color 0.2s ease-in-out',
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
