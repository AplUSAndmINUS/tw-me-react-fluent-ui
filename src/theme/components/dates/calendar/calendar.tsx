import React from 'react';
import { Grid } from '@mui/material';
import moment from 'moment';

import { useAppDispatch, useAppSelector } from '../../../store/store';
import { CalendarButton } from './calendar-button/calendar-button';
import { CalendarDay } from './calendar-day/calendar-day';
import { RootState } from '../../../store/store';
import {
  setStartDate,
  setEndDate,
} from '../../../store/slicers/datepicker-slice';
import {
  showCalendarView,
  toggleCalendar,
} from '../../../store/slicers/datepicker-slice';
import { setContentView } from '../../../store/slicers/content-view-slice';
import { useDeviceModeAndType } from '../../../utils/hooks/useDeviceModeAndType';

import { CalendarDaysGrid } from './styled';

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
  const dispatch = useAppDispatch();
  const handleCalendarView = (view: 'days' | 'months' | 'years') => () => {
    // console.log('handleCalendarView');
    switch (view) {
      case 'days':
        dispatch(showCalendarView('days'));
        break;
      case 'months':
        dispatch(showCalendarView('months'));
        break;
      case 'years':
        dispatch(showCalendarView('years'));
        break;
      default:
        break;
    }
  };
  return (
    <Grid
      container
      display='flex'
      flexDirection='row'
      alignItems='space-between'
      justifyContent='flex-start'
      marginTop={isMobile ? 2 : 6}
    >
      <Grid item md={3} marginRight={3}>
        <CalendarButton
          handleCalendarView={handleCalendarView('months')}
          isSelectRow={true}
          type='month'
          month={months[currentMonth]}
        />
      </Grid>
      <Grid item md={2}>
        <CalendarButton
          handleCalendarView={handleCalendarView('years')}
          isSelectRow={true}
          type='year'
          year={currentYear}
        />
      </Grid>
    </Grid>
  );
};

const CalendarDayRow = ({ daysOfWeek }: { daysOfWeek: string[] }) => {
  // Helper function for recursion
  const renderDays = (dayIndex = 0): JSX.Element | null => {
    // Base case: if dayIndex exceeds the length of daysOfWeek, stop recursion
    if (dayIndex >= daysOfWeek.length) return null;

    // Log the current day being rendered
    // console.log(`Rendering day: ${daysOfWeek[dayIndex]}`);

    // Recursive case: render the current day and call renderDays recursively for the next day
    return (
      <>
        <div key={daysOfWeek[dayIndex]}>
          <CalendarDay type='day' day={daysOfWeek[dayIndex]} />
        </div>
        {renderDays(dayIndex + 1)}
      </>
    );
  };

  return <>{renderDays()}</>;
};

export const Calendar = () => {
  const dispatch = useAppDispatch();
  const { calendarType, currentMonth, currentView, currentYear } =
    useAppSelector((state: RootState) => state.datePicker);
  const { view } = useAppSelector((state: RootState) => state.contentView);
  const deviceType = useDeviceModeAndType().deviceType;
  const isMobile = deviceType === 'mobile' ? true : false;

  const handleSetDay = (day: number) => () => {
    const setDate = moment().year(currentYear).month(currentMonth).date(day);
    calendarType === 'start'
      ? dispatch(setStartDate(setDate))
      : dispatch(setEndDate(setDate));

    if (!view) {
      dispatch(setContentView('grid'));
    }

    dispatch(toggleCalendar(null));
  };

  const handleSetMonth = (month: number) => () => {
    const setDate =
      calendarType === 'start'
        ? moment().year(currentYear).month(month).startOf('month')
        : moment().year(currentYear).month(month).endOf('month');

    calendarType === 'start'
      ? dispatch(setStartDate(setDate))
      : dispatch(setEndDate(setDate));

    dispatch(showCalendarView('days'));
  };

  const handleSetYear = (year: number) => () => {
    const setDate =
      calendarType === 'start'
        ? moment().year(year).month(currentMonth).startOf('month')
        : moment().year(year).month(currentMonth).endOf('month');

    calendarType === 'start'
      ? dispatch(setStartDate(setDate))
      : dispatch(setEndDate(setDate));

    dispatch(showCalendarView('months'));
  };

  // Lines 168-199 for creating the calendar view
  const getCalendarDays = (year: number, month: number) => {
    const firstDayOfMonth = new Date(year, month, 1);
    const lastDayOfMonth = new Date(year, month + 1, 0);
    const firstDayOfWeek = firstDayOfMonth.getDay(); // Sunday - Saturday : 0 - 6
    const totalDaysInMonth = lastDayOfMonth.getDate();

    const prevMonthDays = [];
    const currentMonthDays = [];
    const nextMonthDays = [];

    // Fill the days for the previous month
    for (let i = 0; i < firstDayOfWeek; i++) {
      prevMonthDays.unshift('');
    }

    // Fill the days for the current month
    for (let i = 1; i <= totalDaysInMonth; i++) {
      currentMonthDays.push(i.toString());
    }

    // Fill the days for the next month to complete the last week
    const totalDaysDisplayed = prevMonthDays.length + currentMonthDays.length;
    const remainingDays = 7 - (totalDaysDisplayed % 7);
    for (let i = 0; i < remainingDays; i++) {
      nextMonthDays.push('');
    }

    return [...prevMonthDays, ...currentMonthDays, ...nextMonthDays];
  };

  const calendarDays = getCalendarDays(currentYear, currentMonth);
  const totalElements = calendarDays.length;

  return (
    <>
      {currentView === 'days' ? (
        <>
          <CalendarMonthYear
            currentMonth={currentMonth}
            currentYear={currentYear}
            isMobile={isMobile}
          />
          <CalendarDaysGrid>
            <CalendarDayRow daysOfWeek={daysOfWeek} />
            {Array.from({ length: totalElements }).map((_, index) => (
              <div key={index}>
                {calendarDays[index] === '' ? (
                  <CalendarDay type='inactive' />
                ) : (
                  <CalendarDay
                    type='active'
                    handleSetDay={handleSetDay(
                      parseInt(calendarDays[index], 10)
                    )}
                    day={calendarDays[index]}
                  />
                )}
              </div>
            ))}
          </CalendarDaysGrid>
        </>
      ) : currentView === 'months' ? (
        <>
          <CalendarMonthYear
            currentMonth={currentMonth}
            currentYear={currentYear}
            isMobile={isMobile}
          />
          <Grid
            container
            rowGap={isMobile ? 1 : 3}
            columnSpacing={isMobile ? 1 : 3}
            alignItems='stretch'
            justifyContent='space-evenly'
            marginTop={isMobile ? 2 : 4}
            marginBottom={isMobile ? 4 : 0}
          >
            {months.map((month, index) => (
              <>
                <Grid item md={3} key={index}>
                  <CalendarButton
                    handleSetMonth={handleSetMonth(index)}
                    type='month'
                    month={month}
                  />
                </Grid>
              </>
            ))}
          </Grid>
        </>
      ) : (
        <>
          <CalendarMonthYear
            currentMonth={currentMonth}
            currentYear={currentYear}
            isMobile={isMobile}
          />
          <Grid
            container
            rowGap={isMobile ? 1 : 3}
            columnSpacing={isMobile ? 1 : 3}
            alignItems='stretch'
            justifyContent='space-evenly'
            marginTop={isMobile ? 2 : 4}
            marginBottom={isMobile ? 4 : 0}
          >
            {Array.from({ length: 16 }).map((_, index) => {
              const year = currentYear - 11 + index;
              if (year > moment().year()) return null;
              return (
                <Grid item md={3} key={index}>
                  <CalendarButton
                    handleSetYear={handleSetYear(year)}
                    type='year'
                    year={year}
                  />
                </Grid>
              );
            })}
          </Grid>
        </>
      )}
    </>
  );
};

export default Calendar;

// // OLD CALENDAR CODE getting all the information about the current month
// const daysInMonth = moment()
//   .year(currentYear)
//   .month(currentMonth)
//   .daysInMonth();
// const firstDayOfMonth = moment()
//   .year(currentYear)
//   .month(currentMonth)
//   .startOf('month')
//   .day();
// const prevMonthDisplayDays = firstDayOfMonth;
// const totalDays = (Math.ceil(daysInMonth + prevMonthDisplayDays) / 7) * 7;
// const calendarDays = Array.from({ length: totalDays }, (_, index) => {
//   const day = index - prevMonthDisplayDays + 1;
//   return day > 0 && day <= daysInMonth ? day : null;
// });
// const currentMonthDays = calendarDays.length;

// // gets total days to display on the grid so they always show 7 per row
// const totalDaysDisplayed = prevMonthDisplayDays + currentMonthDays;
// const totalElements =
//   totalDaysDisplayed + ((7 - (totalDaysDisplayed % 7)) % 7);

/* <CalendarDaysGrid>
<CalendarDayRow daysOfWeek={daysOfWeek} />
{Array.from({ length: totalElements }).map((_, index) => (
  <div key={index}>
    {index < prevMonthDisplayDays ||
    index + 1 >= totalDaysDisplayed ? (
      <CalendarDay type='inactive' />
    ) : (
      <CalendarDay
        type='active'
        handleSetDay={handleSetDay(
          calendarDays[index - prevMonthDisplayDays + 1] ?? 0
        )}
        day={calendarDays[index - prevMonthDisplayDays + 1] ?? ''}
      />
    )}
  </div>
))}
</CalendarDaysGrid> */
