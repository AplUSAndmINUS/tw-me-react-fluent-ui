import React from 'react';
import { Typography } from '@mui/material';

import { useChangeTheme } from '../../../../utils/hooks/useChangeTheme';
import { CalendarButtonCard } from './styled';

interface CalendarButtonProps {
  month?: string;
  handleCalendarView?: () => void;
  handleSetMonth?: (month: string) => void;
  handleSetYear?: (year: number) => void;
  isSelectRow?: boolean;
  type: 'year' | 'month';
  year?: number;
}

// used for months and years selection
export const CalendarButton = ({
  isSelectRow = false,
  handleCalendarView = () => {},
  handleSetMonth = () => {},
  handleSetYear = () => {},
  month = '',
  type,
  year = 2024,
}: CalendarButtonProps) => {
  const { isDarkMode } = useChangeTheme();

  return (
    <>
      {type === 'month' ? (
        <CalendarButtonCard
          isSelectRow={isSelectRow}
          onClick={
            isSelectRow ? handleCalendarView : () => handleSetMonth(month)
          }
        >
          <Typography
            variant='h3'
            color={isDarkMode ? 'white' : 'black'}
            textTransform='lowercase'
            padding={3}
            marginLeft={1}
            marginRight={1}
            style={{ cursor: 'pointer !important' }}
          >
            {month}
          </Typography>
        </CalendarButtonCard>
      ) : (
        <CalendarButtonCard
          isSelectRow={isSelectRow}
          onClick={isSelectRow ? handleCalendarView : () => handleSetYear(year)}
        >
          <Typography
            variant='h3'
            color={isDarkMode ? 'white' : 'black'}
            padding={3}
            textTransform='lowercase'
            style={{ cursor: 'pointer !important' }}
          >
            {year}
          </Typography>
        </CalendarButtonCard>
      )}
    </>
  );
};

export default CalendarButton;
