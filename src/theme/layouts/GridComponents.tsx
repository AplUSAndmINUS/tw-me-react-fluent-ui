import React, { useEffect, useState } from 'react';
import dayjs from 'dayjs';
import weekday from 'dayjs/plugin/weekday';
import weekOfYear from 'dayjs/plugin/weekOfYear';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
import { useLocation } from 'react-router-dom';

import { useTheme } from '../ThemeProvider';
import { useLayout, GridColumns, GridLayout } from './useLayouts';

dayjs.extend(weekday);
dayjs.extend(weekOfYear);
dayjs.extend(isSameOrBefore);

// Blog Post Grid
interface BlogPost {
  image: string;
  title: string;
  date: string;
}

export const BlogGrid: React.FC<{
  posts: BlogPost[];
}> = ({ posts }) => {
  return (
    <div className='blog-grid blog-cards'>
      {posts.map((post, index) => (
        <div key={index} className='blog-card'>
          <img src={post.image} alt={post.title} />
          <div className='blog-content'>
            <h3>{post.title}</h3>
            <div className='date'>{post.date}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

// Skills Grid
interface Skill {
  value: number;
  name: string;
}

export const SkillsGrid: React.FC<{
  skills: Skill[];
}> = ({ skills }) => {
  return (
    <div className='skills-grid'>
      {skills.map((skill, index) => (
        <div key={index} className='skill-item'>
          <div className='skill-circle'>{skill.value}</div>
          <div className='skill-name'>{skill.name}</div>
        </div>
      ))}
    </div>
  );
};

// Professional Summary Grid
interface SummaryItem {
  icon: React.ReactNode;
  content: string;
}

export const SummaryGrid: React.FC<{
  items: SummaryItem[];
}> = ({ items }) => {
  return (
    <div className='summary-grid'>
      {items.map((item, index) => (
        <div key={index} className='summary-item'>
          <div className='summary-icon'>{item.icon}</div>
          <div className='summary-content'>{item.content}</div>
        </div>
      ))}
    </div>
  );
};

// Year Grid for Blog Archive
interface Year {
  year: number;
  onClick: () => void;
}

export const YearGrid: React.FC<{
  years: Year[];
}> = ({ years }) => {
  return (
    <div className='year-grid'>
      {years.map((item, index) => (
        <div
          key={index}
          className='year-item'
          onClick={item.onClick}
          role='button'
          tabIndex={0}
        >
          {item.year}
        </div>
      ))}
    </div>
  );
};

// Generic Content Grid
type GridType = '1x2' | '2x2' | '3x3' | '4x4' | '3x9' | '1col';

export const ContentGrid: React.FC<{
  children: React.ReactNode;
  type: GridType;
}> = ({ children, type }) => {
  return <div className={`content-grid grid-${type}`}>{children}</div>;
};

// Viewport Grid
interface ViewportGridProps {
  leftChildren?: React.ReactNode;
  rightChildren?: React.ReactNode;
  className?: string;
  reversed?: boolean;
  imagePosition?: 'left' | 'right' | 'top' | 'bottom';
  respectLayoutPreference?: boolean;
  columns?: {
    left?: GridColumns;
    right?: GridColumns;
  };
  layout?: GridLayout;
  fullscreen?: boolean;
  nested?: boolean;
}

// Calendar Grid
interface CalendarEvent {
  date: Date;
  title: string;
}

interface CalendarGridProps {
  selectedDate?: Date;
  events?: CalendarEvent[];
  onDateSelect?: (date: Date) => void;
  onMonthChange?: (date: Date) => void;
}

export const CalendarGrid: React.FC<CalendarGridProps> = ({
  selectedDate = new Date(),
  events = [],
  onDateSelect,
  onMonthChange,
}) => {
  const [currentDate, setCurrentDate] = React.useState(dayjs(selectedDate));
  const today = dayjs();

  // Get calendar days for the current month
  const getDaysInMonth = () => {
    const start = currentDate.startOf('month').startOf('week');
    const end = currentDate.endOf('month').endOf('week');
    const days: dayjs.Dayjs[] = [];

    let day = start;
    while (day.isSameOrBefore(end)) {
      days.push(day);
      day = day.add(1, 'day');
    }

    return days;
  };

  // Check if a date has events
  const hasEvents = (date: dayjs.Dayjs) => {
    return events.some(
      (event) =>
        dayjs(event.date).format('YYYY-MM-DD') === date.format('YYYY-MM-DD')
    );
  };

  // Handle month navigation
  const handlePrevMonth = () => {
    const newDate = currentDate.subtract(1, 'month');
    setCurrentDate(newDate);
    onMonthChange?.(newDate.toDate());
  };

  const handleNextMonth = () => {
    const newDate = currentDate.add(1, 'month');
    setCurrentDate(newDate);
    onMonthChange?.(newDate.toDate());
  };

  // Handle date selection
  const handleDateSelect = (date: dayjs.Dayjs) => {
    onDateSelect?.(date.toDate());
  };

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const days = getDaysInMonth();

  return (
    <div className='calendar-grid'>
      <div className='calendar-controls'>
        <button className='control-button' onClick={handlePrevMonth}>
          Previous
        </button>
        <div className='month-year'>{currentDate.format('MMMM YYYY')}</div>
        <button className='control-button' onClick={handleNextMonth}>
          Next
        </button>
      </div>
      <div className='calendar-header'>
        {weekDays.map((day) => (
          <div key={day} className='weekday'>
            {day}
          </div>
        ))}
      </div>
      <div className='calendar-body'>
        {days.map((day, index) => (
          <div
            key={index}
            className={`calendar-day ${
              day.format('YYYY-MM-DD') === today.format('YYYY-MM-DD')
                ? 'today'
                : ''
            } ${
              day.format('YYYY-MM-DD') ===
              dayjs(selectedDate).format('YYYY-MM-DD')
                ? 'selected'
                : ''
            } ${day.month() !== currentDate.month() ? 'other-month' : ''} ${
              hasEvents(day) ? 'has-events' : ''
            }`}
            onClick={() => handleDateSelect(day)}
          >
            {day.date()}
          </div>
        ))}
      </div>
    </div>
  );
};

export const ViewportGrid: React.FC<ViewportGridProps> = ({
  leftChildren,
  rightChildren,
  className = '',
  reversed = false,
  imagePosition = 'left',
  respectLayoutPreference = true,
  columns = {
    left: leftChildren ? 3 : (0 as GridColumns),
    right: rightChildren ? 9 : (12 as GridColumns),
  },
  layout = 'standard',
  fullscreen = false,
  nested = false,
}) => {
  const { layoutPreference, readingDirection } = useTheme();
  const location = useLocation();
  const [isExiting, setIsExiting] = useState(false);
  const [isEntering, setIsEntering] = useState(false);

  // Handle route changes
  useEffect(() => {
    setIsEntering(true);
    const timer = setTimeout(() => setIsEntering(false), 200); // Match transition duration
    return () => clearTimeout(timer);
  }, [location.pathname]);

  // Handle exit animations
  useEffect(() => {
    const handleBeforeRouteChange = () => {
      setIsExiting(true);
      // Reset after animation
      setTimeout(() => setIsExiting(false), 200);
    };

    // Listen for route changes
    window.addEventListener('beforeunload', handleBeforeRouteChange);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeRouteChange);
    };
  }, []);

  const { getLayoutStyles, getResponsiveStyles } = useLayout({
    defaultColumns: Math.min(
      (columns.left || 3) + (columns.right || 9),
      12
    ) as GridColumns,
    defaultLayout: layout,
    respectLayoutPreference,
  });

  // Determine the final layout based on preferences
  const shouldReverse = React.useMemo(() => {
    if (!respectLayoutPreference) return reversed;

    // Adjust layout based on reading direction and layout preference
    if (layoutPreference === 'left-handed') {
      return readingDirection === 'rtl' ? !reversed : reversed;
    }
    return readingDirection === 'rtl' ? reversed : !reversed;
  }, [reversed, respectLayoutPreference, layoutPreference, readingDirection]);

  // Determine the position classes
  const positionClasses = React.useMemo(() => {
    const classes = ['viewport-grid'];
    if (className) classes.push(className);
    if (shouldReverse) classes.push('reversed');
    if (imagePosition === 'top' || imagePosition === 'bottom')
      classes.push('stacked');
    if (imagePosition === 'bottom' || imagePosition === 'right')
      classes.push('flipped');
    if (fullscreen) classes.push('fullscreen');
    if (nested) classes.push('nested');
    if (isExiting) classes.push('exiting');
    return classes.join(' ');
  }, [className, shouldReverse, imagePosition, fullscreen, nested, isExiting]);

  // Get grid styles
  const gridStyles = React.useMemo(() => {
    const styles = getLayoutStyles();
    const responsiveStyles = getResponsiveStyles();

    // Adjust column sizes based on props
    if (!shouldReverse) {
      styles.gridTemplateColumns = `${columns.left}fr ${columns.right}fr`;
    } else {
      styles.gridTemplateColumns = `${columns.right}fr ${columns.left}fr`;
    }

    return {
      ...styles,
      ...responsiveStyles,
    };
  }, [columns, shouldReverse, getLayoutStyles, getResponsiveStyles]);

  return (
    <div className={positionClasses} style={gridStyles}>
      {leftChildren && (
        <div
          className={`viewport-left ${isEntering ? 'animate-in' : ''}`}
          style={nested ? { padding: 0 } : undefined}
        >
          {shouldReverse ? rightChildren : leftChildren}
        </div>
      )}
      {rightChildren && (
        <div
          className={`viewport-right ${isEntering ? 'animate-in' : ''}`}
          style={nested ? { padding: 0 } : undefined}
        >
          {shouldReverse ? leftChildren : rightChildren}
        </div>
      )}
    </div>
  );
};

// Viewport Grids usage
// import { ViewportGrid } from './layouts/GridComponents';

// const MyPage = () => {
//   // Example with image on the left (default)
//   return (
//     <ViewportGrid
//       leftChildren={
//         <img src="/path/to/image.jpg" alt="Description" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
//       }
//       rightChildren={
//         <div>
//           <h1>Your Content Here</h1>
//           <p>Any content you want to display...</p>
//         </div>
//       }
//       // Optional props:
//       reversed={false} // Set to true to swap left and right content
//       imagePosition="left" // 'left' | 'right' | 'top' | 'bottom'
//       respectLayoutPreference={true} // Whether to respect user's layout preferences
//     />
//   );
