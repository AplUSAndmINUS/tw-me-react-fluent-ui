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

  const dropdownStyles = {
    root: {
      width: '100%',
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
