import React from 'react';
import { Text, mergeStyles } from '@fluentui/react';
import { useAppTheme } from '../../../../ThemeProvider';

// import { useChangeTheme } from '../../../../utils/hooks/useChangeTheme';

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
export const CalendarButton: React.FC<CalendarButtonProps> = ({
  isSelectRow = false,
  handleCalendarView = () => {},
  handleSetMonth = () => {},
  handleSetYear = () => {},
  month = '',
  type,
  year = 2024,
}) => {
  const { fluentTheme } = useAppTheme();

  const buttonClass = mergeStyles({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: fluentTheme.spacing.l2,
    margin: `0 ${fluentTheme.spacing.s1}`,
    cursor: 'pointer',
    backgroundColor: fluentTheme.palette.neutralLighter,
    borderRadius: fluentTheme.effects.roundedCorner2,
    transition: 'background-color 0.2s ease',
    selectors: {
      '&:hover': {
        backgroundColor: fluentTheme.palette.neutralLight,
      },
    },
  });

  const textClass = mergeStyles({
    fontSize: fluentTheme.fonts.xLarge.fontSize,
    fontWeight: fluentTheme.fonts.xLarge.fontWeight,
    color: fluentTheme.palette.neutralPrimary,
    textTransform: 'lowercase',
    margin: 0,
  });

  return (
    <div>
      {type === 'month' ? (
        <div
          className={buttonClass}
          onClick={
            isSelectRow ? handleCalendarView : () => handleSetMonth(month)
          }
        >
          <Text className={textClass}>{month}</Text>
        </div>
      ) : (
        <div
          className={buttonClass}
          onClick={isSelectRow ? handleCalendarView : () => handleSetYear(year)}
        >
          <Text className={textClass}>{year}</Text>
        </div>
      )}
    </div>
  );
};

export default CalendarButton;
