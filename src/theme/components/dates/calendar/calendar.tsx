import React from 'react';
import { Stack, mergeStyles } from '@fluentui/react';
// import dayjs from 'dayjs'; // TODO: update and implement

import { CalendarButton } from './calendar-button/calendar-button';
import { CalendarDay } from './calendar-day/calendar-day';
import { useAppTheme } from '../../../hooks/useAppTheme';

interface CalendarMonthYearProps {
  currentMonth: number;
  currentYear: number;
  isMobile: boolean;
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

const CalendarMonthYear = ({
  currentMonth,
  currentYear,
  isMobile,
}: CalendarMonthYearProps) => {
  const handleCalendarView = (view: 'days' | 'months' | 'years') => () => {
    // TODO: Implement calendar view handling
  };

  return (
    <Stack
      horizontal
      tokens={{ childrenGap: 24 }}
      styles={{ root: { marginTop: isMobile ? 16 : 48 } }}
    >
      <CalendarButton
        handleCalendarView={handleCalendarView('months')}
        isSelectRow={true}
        type='month'
        month={months[currentMonth]}
      />
      <CalendarButton
        handleCalendarView={handleCalendarView('years')}
        isSelectRow={true}
        type='year'
        year={currentYear}
      />
    </Stack>
  );
};

const CalendarDayRow = ({ daysOfWeek }: { daysOfWeek: string[] }) => {
  const renderDays = (dayIndex = 0): React.ReactElement | null => {
    if (dayIndex >= daysOfWeek.length) return null;
    return (
      <div>
        <div key={daysOfWeek[dayIndex]}>
          <CalendarDay type='day' day={daysOfWeek[dayIndex]} />
        </div>
        {renderDays(dayIndex + 1)}
      </div>
    );
  };

  return <div>{renderDays()}</div>;
};

export const Calendar = () => {
  const { theme } = useAppTheme();
  const isMobile = false; // TODO: Implement mobile detection

  const getCalendarDays = (year: number, month: number) => {
    const firstDayOfMonth = new Date(year, month, 1);
    const lastDayOfMonth = new Date(year, month + 1, 0);
    const firstDayOfWeek = firstDayOfMonth.getDay();
    const totalDaysInMonth = lastDayOfMonth.getDate();

    const prevMonthDays = [];
    const currentMonthDays = [];
    const nextMonthDays = [];

    for (let i = 0; i < firstDayOfWeek; i++) {
      prevMonthDays.unshift('');
    }

    for (let i = 1; i <= totalDaysInMonth; i++) {
      currentMonthDays.push(i.toString());
    }

    const totalDaysDisplayed = prevMonthDays.length + currentMonthDays.length;
    const remainingDays = 7 - (totalDaysDisplayed % 7);
    for (let i = 0; i < remainingDays; i++) {
      nextMonthDays.push('');
    }

    return [...prevMonthDays, ...currentMonthDays, ...nextMonthDays];
  };

  const calendarDays = getCalendarDays(2024, 0); // TODO: Use actual current year and month
  const totalElements = calendarDays.length;

  const calendarGridClass = mergeStyles({
    display: 'grid',
    gridTemplateColumns: 'repeat(7, 1fr)',
    gap: theme.spacing.s1,
    padding: theme.spacing.m,
  });

  // const monthsGridClass = mergeStyles({
  //   display: 'grid',
  //   gridTemplateColumns: 'repeat(4, 1fr)',
  //   gap: isMobile ? theme.spacing.s1 : theme.spacing.m,
  //   padding: isMobile ? theme.spacing.s1 : theme.spacing.m,
  //   marginTop: isMobile ? 16 : 32,
  //   marginBottom: isMobile ? 32 : 0,
  // });

  // const yearsGridClass = mergeStyles({
  //   display: 'grid',
  //   gridTemplateColumns: 'repeat(4, 1fr)',
  //   gap: isMobile ? theme.spacing.s1 : theme.spacing.m,
  //   padding: isMobile ? theme.spacing.s1 : theme.spacing.m,
  //   marginTop: isMobile ? 16 : 32,
  //   marginBottom: isMobile ? 32 : 0,
  // });

  return (
    <div>
      <CalendarMonthYear
        currentMonth={0}
        currentYear={2024}
        isMobile={isMobile}
      />
      <div className={calendarGridClass}>
        <CalendarDayRow daysOfWeek={daysOfWeek} />
        {Array.from({ length: totalElements }).map((_, index) => (
          <div key={index}>
            {calendarDays[index] === '' ? (
              <CalendarDay type='inactive' />
            ) : (
              <CalendarDay
                type='active'
                handleSetDay={() => {}} // TODO: Implement day selection
                day={calendarDays[index]}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Calendar;
