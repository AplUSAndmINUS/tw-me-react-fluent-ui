import React from 'react';
import { mergeStyles } from '@fluentui/react';
import { useAppTheme } from '../../../hooks/useAppTheme';
import { CalendarCard } from '../calendar-card/calendar-card';

export interface CalendarProps {
  selectedDate?: Date;
  onDateSelect?: (date: Date) => void;
  onMonthChange?: (month: number, year: number) => void;
  events?: { [key: string]: number };
  minDate?: Date;
  maxDate?: Date;
  className?: string;
}

export const Calendar: React.FC<CalendarProps> = ({
  selectedDate,
  onDateSelect,
  onMonthChange,
  events = {},
  minDate,
  maxDate,
  className = '',
}) => {
  const { theme } = useAppTheme();

  const containerClass = mergeStyles({
    display: 'flex',
    justifyContent: 'center',
    width: '100%',
    padding: theme.spacing.m,
  });

  return (
    <div className={`${containerClass} ${className}`}>
      <CalendarCard
        selectedDate={selectedDate}
        onDateSelect={onDateSelect}
        onMonthChange={onMonthChange}
        events={events}
        minDate={minDate}
        maxDate={maxDate}
      />
    </div>
  );
};

export default Calendar;
