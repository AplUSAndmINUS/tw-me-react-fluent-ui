import React, { useState } from 'react';
import { Text, mergeStyles } from '@fluentui/react';
import { useAppTheme } from '../../../../hooks/useAppTheme';
import { ContentContainer } from '../../../../layouts/ContentContainer';
import {
  CalendarCard,
  DateHeaderCard,
  CalendarDayCard,
  DatePickerCard,
} from '../index';

export interface CalendarCardDemoProps {
  className?: string;
}

export const CalendarCardDemo: React.FC<CalendarCardDemoProps> = ({
  className = '',
}) => {
  const { theme } = useAppTheme();
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  // Sample events data
  const sampleEvents = {
    '2024-07-05': 2,
    '2024-07-10': 1,
    '2024-07-15': 3,
    '2024-07-20': 1,
  };

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    console.log('Selected date:', date);
  };

  const handleMonthChange = (month: number, year: number) => {
    console.log('Month changed:', month, year);
  };

  const sectionClass = mergeStyles({
    marginBottom: theme.spacing.xl,
  });

  const titleClass = mergeStyles({
    fontSize: theme.fonts.xLarge.fontSize,
    fontWeight: theme.fonts.xLarge.fontWeight,
    color: theme.palette.neutralPrimary,
    marginBottom: theme.spacing.m,
    textTransform: 'lowercase',
  });

  const descriptionClass = mergeStyles({
    fontSize: theme.fonts.medium.fontSize,
    color: theme.palette.neutralSecondary,
    marginBottom: theme.spacing.l1,
    lineHeight: '1.5',
  });

  const gridClass = mergeStyles({
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: theme.spacing.m,
    marginBottom: theme.spacing.l1,
  });

  const yearGridClass = mergeStyles({
    display: 'grid',
    gridTemplateColumns: 'repeat(6, 1fr)',
    gap: theme.spacing.s2,
    marginBottom: theme.spacing.l1,
  });

  return (
    <ContentContainer className={className} fullWidth>
      {/* Full Calendar */}
      <div className={sectionClass}>
        <Text className={titleClass}>interactive calendar</Text>
        <Text className={descriptionClass}>
          Full calendar with month/year navigation and event indicators
        </Text>
        <CalendarCard
          selectedDate={selectedDate}
          onDateSelect={handleDateSelect}
          onMonthChange={handleMonthChange}
          events={sampleEvents}
        />
      </div>

      {/* Date Headers */}
      <div className={sectionClass}>
        <Text className={titleClass}>date headers</Text>
        <Text className={descriptionClass}>
          Date header cards for separating content by date
        </Text>
        <DateHeaderCard date={2024} format='year' />
        <DateHeaderCard date='2024-07-05' format='month' />
        <DateHeaderCard date={new Date()} format='full' />
      </div>

      {/* Individual Day Cards */}
      <div className={sectionClass}>
        <Text className={titleClass}>calendar day cards</Text>
        <Text className={descriptionClass}>
          Individual day cards with different states
        </Text>
        <div className={gridClass}>
          <div>
            <Text variant='medium'>Header (Days of Week)</Text>
            <CalendarDayCard day='mo' type='header' />
          </div>
          <div>
            <Text variant='medium'>Active Day</Text>
            <CalendarDayCard
              day={15}
              type='active'
              onClick={() => console.log('Day clicked')}
            />
          </div>
          <div>
            <Text variant='medium'>Today</Text>
            <CalendarDayCard
              day={5}
              type='today'
              onClick={() => console.log('Today clicked')}
            />
          </div>
          <div>
            <Text variant='medium'>Selected</Text>
            <CalendarDayCard
              day={10}
              type='selected'
              onClick={() => console.log('Selected clicked')}
            />
          </div>
          <div>
            <Text variant='medium'>With Events</Text>
            <CalendarDayCard
              day={20}
              type='active'
              hasEvents={true}
              eventCount={3}
              onClick={() => console.log('Day with events clicked')}
            />
          </div>
          <div>
            <Text variant='medium'>Inactive</Text>
            <CalendarDayCard type='inactive' />
          </div>
        </div>
      </div>

      {/* Date Picker Cards */}
      <div className={sectionClass}>
        <Text className={titleClass}>date picker cards</Text>
        <Text className={descriptionClass}>Month and year selection cards</Text>
        <div style={{ marginBottom: theme.spacing.m }}>
          <Text
            variant='medium'
            styles={{ root: { marginBottom: theme.spacing.s1 } }}
          >
            Month Picker
          </Text>
          <div className={gridClass}>
            <DatePickerCard
              value='january'
              type='month'
              onClick={() => console.log('January clicked')}
            />
            <DatePickerCard
              value='february'
              type='month'
              isSelected={true}
              onClick={() => console.log('February clicked')}
            />
            <DatePickerCard
              value='march'
              type='month'
              onClick={() => console.log('March clicked')}
            />
          </div>
        </div>

        <div>
          <Text
            variant='medium'
            styles={{ root: { marginBottom: theme.spacing.s1 } }}
          >
            Year Picker
          </Text>
          <div className={yearGridClass}>
            {[2020, 2021, 2022, 2023, 2024, 2025].map((year) => (
              <DatePickerCard
                key={year}
                value={year}
                type='year'
                isSelected={year === 2024}
                onClick={() => console.log(`${year} clicked`)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Blog-style Layout Example */}
      <div className={sectionClass}>
        <Text className={titleClass}>blog layout example</Text>
        <Text className={descriptionClass}>
          Example of how calendar cards integrate with content
        </Text>

        <DateHeaderCard date={2024} format='year' />

        <div style={{ marginLeft: theme.spacing.l1 }}>
          <DateHeaderCard date='2024-07-01' format='month' />

          <div
            style={{
              marginLeft: theme.spacing.l1,
              marginBottom: theme.spacing.m,
            }}
          >
            <div
              style={{
                padding: theme.spacing.m,
                backgroundColor: theme.palette.neutralLighterAlt,
                borderRadius: 0,
                marginBottom: theme.spacing.s2,
              }}
            >
              <Text>Sample blog post from July 2024</Text>
            </div>
            <div
              style={{
                padding: theme.spacing.m,
                backgroundColor: theme.palette.neutralLighterAlt,
                borderRadius: 0,
                marginBottom: theme.spacing.s2,
              }}
            >
              <Text>Another blog post from July 2024</Text>
            </div>
          </div>

          <DateHeaderCard date='2024-06-01' format='month' />

          <div style={{ marginLeft: theme.spacing.l1 }}>
            <div
              style={{
                padding: theme.spacing.m,
                backgroundColor: theme.palette.neutralLighterAlt,
                borderRadius: 0,
                marginBottom: theme.spacing.s2,
              }}
            >
              <Text>Sample blog post from June 2024</Text>
            </div>
          </div>
        </div>
      </div>
    </ContentContainer>
  );
};

export default CalendarCardDemo;
