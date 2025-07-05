import React, { useState } from 'react';
import { mergeStyles } from '@fluentui/react';
import { useAppTheme } from '../../../hooks/useAppTheme';
import { CalendarDayCard } from './calendar-day-card/calendar-day-card';
import { DatePickerCard } from './date-picker-card/date-picker-card';

export interface CalendarCardProps {
  selectedDate?: Date;
  onDateSelect?: (date: Date) => void;
  onMonthChange?: (month: number, year: number) => void;
  events?: { [key: string]: number }; // date string -> event count
  minDate?: Date;
  maxDate?: Date;
  className?: string;
}

export const months = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const daysOfWeek = ['su', 'm', 'tu', 'w', 'th', 'f', 'sa'];

export const CalendarCard: React.FC<CalendarCardProps> = ({
  selectedDate,
  onDateSelect,
  onMonthChange,
  events = {},
  minDate,
  maxDate,
  className = '',
}) => {
  const { theme } = useAppTheme();

  const [currentDate, setCurrentDate] = useState(selectedDate || new Date());
  const [view, setView] = useState<'calendar' | 'months' | 'years'>('calendar');

  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();
  const today = new Date();

  const handleMonthClick = () => {
    setView('months');
  };

  const handleYearClick = () => {
    setView('years');
  };

  const handleMonthSelect = (monthIndex: number) => {
    const newDate = new Date(currentYear, monthIndex, 1);
    setCurrentDate(newDate);
    setView('calendar');
    onMonthChange?.(monthIndex, currentYear);
  };

  const handleYearSelect = (year: number) => {
    const newDate = new Date(year, currentMonth, 1);
    setCurrentDate(newDate);
    setView('calendar');
    onMonthChange?.(currentMonth, year);
  };

  const handleDaySelect = (day: number) => {
    const selectedDay = new Date(currentYear, currentMonth, day);
    setCurrentDate(selectedDay);
    onDateSelect?.(selectedDay);
  };

  const isDateDisabled = (date: Date): boolean => {
    if (minDate && date < minDate) return true;
    if (maxDate && date > maxDate) return true;
    return false;
  };

  const getCalendarDays = () => {
    const firstDayOfMonth = new Date(currentYear, currentMonth, 1);
    const lastDayOfMonth = new Date(currentYear, currentMonth + 1, 0);
    const firstDayOfWeek = firstDayOfMonth.getDay();
    const totalDaysInMonth = lastDayOfMonth.getDate();

    const days: Array<{ day: number | null; isCurrentMonth: boolean }> = [];

    // Add empty cells for days from previous month
    for (let i = 0; i < firstDayOfWeek; i++) {
      days.push({ day: null, isCurrentMonth: false });
    }

    // Add days of current month
    for (let day = 1; day <= totalDaysInMonth; day++) {
      days.push({ day, isCurrentMonth: true });
    }

    // Add empty cells for next month to complete the grid
    const totalCells = Math.ceil(days.length / 7) * 7;
    while (days.length < totalCells) {
      days.push({ day: null, isCurrentMonth: false });
    }

    return days;
  };

  const getYearRange = () => {
    const startYear = Math.floor(currentYear / 12) * 12;
    return Array.from({ length: 12 }, (_, i) => startYear + i);
  };

  const calendarGridClass = mergeStyles({
    display: 'grid',
    gridTemplateColumns: 'repeat(7, 1fr)',
    gap: theme.spacing.s1,
    width: '100%',
    maxWidth: '400px',
  });

  const monthsGridClass = mergeStyles({
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: theme.spacing.s2,
    width: '100%',
    maxWidth: '400px',
  });

  const yearsGridClass = mergeStyles({
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: theme.spacing.s2,
    width: '100%',
    maxWidth: '400px',
  });

  const containerClass = mergeStyles({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: theme.spacing.m,
    padding: theme.spacing.m,
  });

  const headerClass = mergeStyles({
    display: 'flex',
    gap: theme.spacing.s2,
    marginBottom: theme.spacing.m,
  });

  // Calendar view
  if (view === 'calendar') {
    const calendarDays = getCalendarDays();

    return (
      <div className={`${containerClass} ${className}`}>
        <div className={headerClass}>
          <DatePickerCard
            value={months[currentMonth].toLowerCase()}
            type='month'
            onClick={handleMonthClick}
          />
          <DatePickerCard
            value={currentYear}
            type='year'
            onClick={handleYearClick}
          />
        </div>

        <div className={calendarGridClass}>
          {/* Header row with days of week */}
          {daysOfWeek.map((day) => (
            <CalendarDayCard key={day} day={day} type='header' />
          ))}

          {/* Calendar days */}
          {calendarDays.map((dayData, index) => {
            if (!dayData.day) {
              return <CalendarDayCard key={`empty-${index}`} type='inactive' />;
            }

            const dayDate = new Date(currentYear, currentMonth, dayData.day);
            const dayKey = dayDate.toISOString().split('T')[0];
            const isToday =
              dayDate.getDate() === today.getDate() &&
              dayDate.getMonth() === today.getMonth() &&
              dayDate.getFullYear() === today.getFullYear();
            const isSelected =
              selectedDate &&
              dayDate.getDate() === selectedDate.getDate() &&
              dayDate.getMonth() === selectedDate.getMonth() &&
              dayDate.getFullYear() === selectedDate.getFullYear();
            const isDisabled = isDateDisabled(dayDate);
            const eventCount = events[dayKey] || 0;

            return (
              <CalendarDayCard
                key={`day-${dayData.day}`}
                day={dayData.day}
                type={isSelected ? 'selected' : isToday ? 'today' : 'active'}
                onClick={() => handleDaySelect(dayData.day!)}
                hasEvents={eventCount > 0}
                eventCount={eventCount}
                isDisabled={isDisabled}
              />
            );
          })}
        </div>
      </div>
    );
  }

  // Months view
  if (view === 'months') {
    return (
      <div className={`${containerClass} ${className}`}>
        <div className={headerClass}>
          <DatePickerCard
            value={currentYear}
            type='year'
            onClick={handleYearClick}
          />
        </div>

        <div className={monthsGridClass}>
          {months.map((month, index) => (
            <DatePickerCard
              key={month}
              value={month.toLowerCase()}
              type='month'
              onClick={() => handleMonthSelect(index)}
              isSelected={index === currentMonth}
            />
          ))}
        </div>
      </div>
    );
  }

  // Years view
  if (view === 'years') {
    const yearRange = getYearRange();

    return (
      <div className={`${containerClass} ${className}`}>
        <div className={yearsGridClass}>
          {yearRange.map((year) => (
            <DatePickerCard
              key={year}
              value={year}
              type='year'
              onClick={() => handleYearSelect(year)}
              isSelected={year === currentYear}
            />
          ))}
        </div>
      </div>
    );
  }

  return null;
};

export default CalendarCard;
