import React from 'react';
import { Dropdown, IDropdownOption, IDropdownStyles } from '@fluentui/react';
import { useAppTheme } from '../../../ThemeProvider';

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
    },
    label: {
      color: theme.palette.neutralPrimary,
      fontFamily: theme.typography.fonts.body.fontFamily,
      fontSize: theme.typography.fontSizes.clamp4,
      fontWeight: theme.typography.fontWeights.medium as 500,
      letterSpacing: theme.typography.letterSpacing.normal,
      lineHeight: theme.typography.lineHeights.tight,
      textTransform: 'lowercase' as const,
    },
    dropdown: {
      padding: theme.spacing.m,
      borderRadius: theme.spacing.s2,
      fontFamily: theme.typography.fonts.body.fontFamily,
      fontSize: theme.typography.fontSizes.clamp4,
      fontWeight: theme.typography.fontWeights.medium as 500,
      letterSpacing: theme.typography.letterSpacing.normal,
      lineHeight: theme.typography.lineHeights.tight,
    },
    dropdownOptionText: {
      fontFamily: theme.typography.fonts.body.fontFamily,
      fontSize: theme.typography.fonts.medium.fontSize,
      fontWeight: theme.typography.fontWeights.medium as 500,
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
