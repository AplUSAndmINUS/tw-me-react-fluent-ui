import React from 'react';
import { Stack, Text, mergeStyles, Icon } from '@fluentui/react';
  
import { useAppTheme } from '../../ThemeProvider';

export interface ScrollerProps {
  text: string;
  isHomePage?: boolean;
}

export const Scroller: React.FC<ScrollerProps> = ({
  text,
  isHomePage = false,
}) => {
  const { fluentTheme } = useAppTheme();

  const containerClass = mergeStyles({
    position: 'fixed',
    bottom: 0,
    right: 0,
    left: 0,
    marginTop: fluentTheme.spacing.m,
    marginBottom: fluentTheme.spacing.m,
  });

  const textClass = mergeStyles({
    fontFamily: fluentTheme.fonts.medium.fontFamily,
    fontSize: '1.25rem',
    fontWeight: isHomePage
      ? fluentTheme.fonts.medium.fontWeight
      : fluentTheme.fonts.large.fontWeight,
    letterSpacing: '0.2rem',
    marginRight: fluentTheme.spacing.s1,
    textTransform: 'lowercase',
    color: isHomePage
      ? fluentTheme.palette.white
      : fluentTheme.palette.neutralPrimary,
  });

  const arrowClass = mergeStyles({
    transform: 'rotate(90deg)',
    fontSize: '1rem',
    color: isHomePage
      ? fluentTheme.palette.white
      : fluentTheme.palette.neutralPrimary,
  });

  return (
    <Stack
      horizontal
      horizontalAlign='center'
      verticalAlign='center'
      tokens={{ childrenGap: 8 }}
      className={containerClass}
    >
      <Text className={textClass}>{text}</Text>
      <Icon iconName='ChevronDown' className={arrowClass} />
    </Stack>
  );
};

export default Scroller;
