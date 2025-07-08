import React from 'react';
import { mergeStyles } from '@fluentui/react';

import { useAppTheme } from '../../hooks/useAppTheme';
import { useIsMobile } from '../../hooks/useMediaQuery';
import { ContentPicker } from '../content-picker/content-picker';
import { DatePicker } from '../dates/date-picker/date-picker';

export const FilterToolbar: React.FC = () => {
  const { theme } = useAppTheme();
  const isMobile = useIsMobile();

  const toolbarStyles = mergeStyles({
    padding: `${theme.spacing.m} 0`,
    width: '100%',
    borderBottom: `1px solid ${theme.palette.neutralLighter}`,
    display: 'flex',
    justifyContent: 'flex-end', // Always align to the right
  });

  const gridContainerStyles = mergeStyles({
    display: 'grid',
    gridTemplateColumns: isMobile
      ? 'repeat(3, minmax(100px, 1fr))' // Three equal columns on mobile, minimum 100px each
      : 'auto auto auto', // Auto-size columns on desktop
    gap: isMobile ? theme.spacing.s : theme.spacing.m,
    alignItems: 'center',
    justifyItems: 'center', // Center items within their grid cells
    width: isMobile ? '100%' : 'auto', // Full width on mobile, auto on desktop
    maxWidth: isMobile ? '100%' : 'none',
  });

  return (
    <div className={toolbarStyles}>
      <div className={gridContainerStyles}>
        <DatePicker dateType='start' />
        <DatePicker dateType='end' />
        <ContentPicker />
      </div>
    </div>
  );
};

export default FilterToolbar;
