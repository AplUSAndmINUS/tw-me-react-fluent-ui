import React, { useState } from 'react';
import { Text, mergeStyles } from '@fluentui/react';
import { useAppTheme } from '../../../../hooks/useAppTheme';
import { ContentContainer } from '../../../../layouts/ContentContainer';
import { DateHeaderCard, CalendarCard } from '../index';
import { GridCard, GridCardContainer } from '../../../card/grid-card/grid-card';

// Sample blog data organized by date
const sampleBlogData = {
  2024: {
    7: [
      // July
      {
        id: 'blog-1',
        title: 'building modern react apps',
        description: 'exploring the latest patterns in react development',
        date: new Date('2024-07-15'),
        imageUrl: 'https://via.placeholder.com/400x250?text=React+Modern',
      },
      {
        id: 'blog-2',
        title: 'fluent ui design system',
        description: 'implementing consistent design with microsoft fluent ui',
        date: new Date('2024-07-10'),
        imageUrl: 'https://via.placeholder.com/400x250?text=Fluent+UI',
      },
    ],
    6: [
      // June
      {
        id: 'blog-3',
        title: 'typescript best practices',
        description:
          'writing maintainable typescript code for large applications',
        date: new Date('2024-06-20'),
        imageUrl: 'https://via.placeholder.com/400x250?text=TypeScript',
      },
    ],
  },
  2023: {
    12: [
      // December
      {
        id: 'blog-4',
        title: 'year in review 2023',
        description: 'reflecting on the technologies and lessons learned',
        date: new Date('2023-12-31'),
        imageUrl: 'https://via.placeholder.com/400x250?text=2023+Review',
      },
    ],
  },
};

// Sample events for calendar
const sampleEvents = {
  '2024-07-15': 1,
  '2024-07-10': 1,
  '2024-06-20': 1,
  '2023-12-31': 1,
};

export interface BlogCalendarExampleProps {
  className?: string;
}

export const BlogCalendarExample: React.FC<BlogCalendarExampleProps> = ({
  className = '',
}) => {
  const { theme } = useAppTheme();
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [showCalendar, setShowCalendar] = useState(false);

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    setShowCalendar(false);
    console.log('Selected date:', date);
  };

  const handleCardClick = (id: string) => {
    console.log('Blog card clicked:', id);
  };

  const handleYearClick = (year: number) => {
    console.log('Year clicked:', year);
    // Could navigate to year view or filter content
  };

  const handleMonthClick = (year: number, month: number) => {
    console.log('Month clicked:', year, month);
    // Could navigate to month view or filter content
  };

  const containerClass = mergeStyles({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.l1,
  });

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

  const nestedContentClass = mergeStyles({
    marginLeft: theme.spacing.l1,
    marginBottom: theme.spacing.l1,
  });

  const calendarToggleClass = mergeStyles({
    marginBottom: theme.spacing.m,
  });

  const toggleButtonClass = mergeStyles({
    padding: theme.spacing.s2,
    backgroundColor: theme.palette.themeLighter,
    border: `1px solid ${theme.palette.themePrimary}`,
    borderRadius: 0,
    cursor: 'pointer',
    color: theme.palette.themePrimary,
    textTransform: 'lowercase',
  });

  return (
    <ContentContainer className={className} fullWidth>
      <div className={containerClass}>
        {/* Calendar Toggle */}
        <div className={sectionClass}>
          <Text className={titleClass}>blog with calendar integration</Text>

          <div className={calendarToggleClass}>
            <button
              className={toggleButtonClass}
              onClick={() => setShowCalendar(!showCalendar)}
            >
              {showCalendar ? 'hide calendar' : 'show calendar'}
            </button>
          </div>

          {showCalendar && (
            <div style={{ marginBottom: theme.spacing.l1 }}>
              <CalendarCard
                selectedDate={selectedDate}
                onDateSelect={handleDateSelect}
                events={sampleEvents}
              />
            </div>
          )}
        </div>

        {/* Blog Content with Date Headers */}
        <div className={sectionClass}>
          <Text className={titleClass}>blog archive</Text>

          {Object.entries(sampleBlogData).map(([year, yearData]) => (
            <div key={year}>
              <DateHeaderCard
                date={parseInt(year)}
                format='year'
                interactive={true}
                onClick={() => handleYearClick(parseInt(year))}
              />

              <div className={nestedContentClass}>
                {Object.entries(yearData).map(([month, posts]) => (
                  <div key={`${year}-${month}`}>
                    <DateHeaderCard
                      date={`${year}-${month.padStart(2, '0')}-01`}
                      format='month'
                      interactive={true}
                      onClick={() =>
                        handleMonthClick(parseInt(year), parseInt(month))
                      }
                    />

                    <div className={nestedContentClass}>
                      <GridCardContainer gap='1rem'>
                        {posts.map((post) => (
                          <GridCard
                            key={post.id}
                            {...post}
                            onClick={() => handleCardClick(post.id)}
                          />
                        ))}
                      </GridCardContainer>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Alternative: Flat Date Layout */}
        <div className={sectionClass}>
          <Text className={titleClass}>alternative flat layout</Text>

          {/* All posts in chronological order with individual date headers */}
          {Object.entries(sampleBlogData)
            .flatMap(([year, yearData]) =>
              Object.entries(yearData).flatMap(([month, posts]) =>
                posts.map((post) => ({
                  ...post,
                  year: parseInt(year),
                  month: parseInt(month),
                }))
              )
            )
            .sort((a, b) => b.date.getTime() - a.date.getTime())
            .map((post) => (
              <div key={post.id} style={{ marginBottom: theme.spacing.l1 }}>
                <DateHeaderCard date={post.date} format='full' />
                <div style={{ marginTop: theme.spacing.s2 }}>
                  <GridCard
                    {...post}
                    onClick={() => handleCardClick(post.id)}
                  />
                </div>
              </div>
            ))}
        </div>

        {/* Portfolio-style: Year cards */}
        <div className={sectionClass}>
          <Text className={titleClass}>portfolio year view</Text>

          <GridCardContainer gap='1rem'>
            {Object.keys(sampleBlogData).map((year) => {
              const yearData =
                sampleBlogData[parseInt(year) as keyof typeof sampleBlogData];
              const yearPosts = Object.values(yearData).flat();
              return (
                <GridCard
                  key={year}
                  id={`year-${year}`}
                  title={year}
                  description={`${yearPosts.length} posts published`}
                  date={new Date(`${year}-01-01`)}
                  onClick={() => handleYearClick(parseInt(year))}
                />
              );
            })}
          </GridCardContainer>
        </div>
      </div>
    </ContentContainer>
  );
};

export default BlogCalendarExample;
