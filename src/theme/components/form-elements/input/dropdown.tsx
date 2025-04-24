import React from 'react';
import { Dropdown, IDropdownOption, IDropdownStyles } from '@fluentui/react';

import { useAppTheme } from '../../../ThemeProvider';
import './dropdown.module.scss';

interface DropdownProps {
  label: string;
  options: IDropdownOption[];
  defaultSelectedKey: string;
  onChange: (
    event: React.FormEvent<HTMLDivElement>,
    option?: IDropdownOption
  ) => void;
  styles?: Partial<IDropdownStyles>;
}

const FluentDropdown: React.FC<DropdownProps> = ({
  label,
  options,
  defaultSelectedKey,
  onChange,
  styles,
}) => {
  const { theme } = useAppTheme();

  const dropdownStyles: Partial<IDropdownStyles> = {
    root: {
      width: '100%',
      selectors: {
        '.ms-Dropdown-title': {
          borderColor: theme.palette.themePrimary,
          backgroundColor: 'transparent',
          border: `1px solid ${theme.palette.themePrimary}`,
          borderRadius: theme.spacing.s2,
          padding: theme.spacing.s,
          fontFamily: theme.typography.fonts.body.fontFamily,
          fontVariationSettings:
            theme.typography.fonts.body.fontVariationSettings,
        },
        '.ms-Dropdown-caretDownWrapper': {
          right: theme.spacing.s,
        },
        '.ms-Dropdown': {
          fontFamily: theme.typography.fonts.body.fontFamily,
          fontVariationSettings:
            theme.typography.fonts.body.fontVariationSettings,
        },
        '.ms-Dropdown-item': {
          fontFamily: theme.typography.fonts.body.fontFamily,
          fontVariationSettings:
            theme.typography.fonts.body.fontVariationSettings,
        },
        '.ms-Dropdown-header': {
          fontFamily: theme.typography.fonts.body.fontFamily,
          fontVariationSettings:
            theme.typography.fonts.body.fontVariationSettings,
        },
        '.ms-Dropdown-optionText': {
          fontFamily: theme.typography.fonts.body.fontFamily,
          fontVariationSettings:
            theme.typography.fonts.body.fontVariationSettings,
        },
        '.ms-Dropdown-items': {
          fontFamily: theme.typography.fonts.body.fontFamily,
          fontVariationSettings:
            theme.typography.fonts.body.fontVariationSettings,
        },
      },
    },
    label: {
      color: theme.palette.neutralPrimary,
      fontFamily: theme.typography.fonts.body.fontFamily,
      fontVariationSettings: theme.typography.fonts.body.fontVariationSettings,
      fontSize: theme.typography.fontSizes.clamp4,
      fontWeight: theme.typography.fonts.medium.fontWeight,
      letterSpacing: theme.typography.letterSpacing.normal,
      lineHeight: theme.typography.lineHeights.tight,
      textTransform: 'lowercase' as const,
      marginBottom: theme.spacing.s,
    },
    dropdown: {
      borderColor: theme.palette.themePrimary,
      fontFamily: theme.typography.fonts.body.fontFamily,
      fontVariationSettings: theme.typography.fonts.body.fontVariationSettings,
      fontSize: theme.typography.fontSizes.clamp4,
      fontWeight: theme.typography.fonts.medium.fontWeight,
      letterSpacing: theme.typography.letterSpacing.normal,
      selectors: {
        ':hover': {
          borderColor: theme.palette.themeDark,
        },
        ':focus': {
          borderColor: theme.palette.themeDarker,
        },
      },
    },
    title: {
      borderColor: theme.palette.themePrimary,
      color: theme.palette.neutralPrimary,
      fontFamily: theme.typography.fonts.body.fontFamily,
      fontVariationSettings: theme.typography.fonts.body.fontVariationSettings,
      fontSize: theme.typography.fontSizes.clamp4,
      fontWeight: theme.typography.fonts.medium.fontWeight,
      letterSpacing: theme.typography.letterSpacing.normal,
      lineHeight: theme.typography.lineHeights.tight,
    },
    caretDown: {
      color: theme.palette.neutralPrimary,
      fontSize: theme.typography.fontSizes.clamp3,
    },
    dropdownItemSelected: {
      backgroundColor: theme.palette.themeLighter,
      color: theme.palette.neutralPrimary,
      fontFamily: theme.typography.fonts.body.fontFamily,
      fontVariationSettings: theme.typography.fonts.body.fontVariationSettings,
      selectors: {
        ':hover': {
          backgroundColor: theme.palette.themeLight,
        },
      },
    },
    dropdownItem: {
      fontFamily: theme.typography.fonts.body.fontFamily,
      fontVariationSettings: theme.typography.fonts.body.fontVariationSettings,
      fontSize: theme.typography.fontSizes.clamp4,
      fontWeight: theme.typography.fonts.medium.fontWeight,
      letterSpacing: theme.typography.letterSpacing.normal,
      color: theme.palette.neutralPrimary,
      selectors: {
        ':hover': {
          backgroundColor: theme.palette.neutralLighter,
          color: theme.palette.neutralPrimary,
        },
      },
    },
    dropdownItemHeader: {
      fontFamily: theme.typography.fonts.body.fontFamily,
      fontVariationSettings: theme.typography.fonts.body.fontVariationSettings,
      fontSize: theme.typography.fontSizes.clamp4,
      fontWeight: theme.typography.fontWeights.semiBold as 600,
      color: theme.palette.neutralSecondary,
    },
    errorMessage: {
      color: theme.semanticColors.errorText,
      fontFamily: theme.typography.fonts.body.fontFamily,
      fontVariationSettings: theme.typography.fonts.body.fontVariationSettings,
      fontSize: theme.typography.fontSizes.clamp3,
    },
  };

  return (
    <Dropdown
      label={label}
      options={options}
      defaultSelectedKey={defaultSelectedKey}
      onChange={onChange}
      styles={{ ...dropdownStyles, ...styles }}
    />
  );
};

export default FluentDropdown;
