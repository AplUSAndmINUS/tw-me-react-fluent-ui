import React from 'react';
import { useAppTheme } from '../../../ThemeProvider';

import { FluentButton } from '../../button/button';

interface MenuButtonProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export const MenuButton: React.FC<MenuButtonProps> = ({
  isOpen,
  onOpenChange,
}) => {
  const { fluentTheme } = useAppTheme();

  const menuButtonStyles = {
    root: {
      width: 'auto',
      height: 'auto',
      padding: 0,
      margin: 0,
    },
    h3: {
      margin: 0,
      textTransform: fluentTheme.typography.fonts.h3
        .textTransform as React.CSSProperties['textTransform'],
    },
  };

  return (
    <>
      <FluentButton
        icon={isOpen ? 'GlobalNavButtonActive' : 'GlobalNavButton'}
        onClick={() => onOpenChange(!isOpen)}
      />
      <h3 style={menuButtonStyles.h3}>Menu</h3>
    </>
  );
};

export default MenuButton;
