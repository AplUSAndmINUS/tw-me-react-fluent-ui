import React from 'react';
import dayjs from 'dayjs';
import weekday from 'dayjs/plugin/weekday';
import weekOfYear from 'dayjs/plugin/weekOfYear';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';

import { useAppTheme } from '../ThemeProvider';
import { GridColumns, GridLayout } from './useLayouts';
import {
  useIsMobile,
  useDeviceOrientation,
  useIsLargeDesktop,
} from '../hooks/useMediaQuery';
import { useColorVisionFilter } from '../hooks/useColorVisionFilter';
import { useNavigationStore } from '../../store/store-specs/navigationStore';

import backgroundImageOneLandscape from '../../assets/images/HomePageCover4kLandscape.jpg';
import backgroundImageOnePortrait from '../../assets/images/HomePageCover4kPortrait.jpeg';
import backgroundImageTwoLandscape from '../../assets/images/HomePageCover4kLandscape2.jpg';
import backgroundImageTwoPortrait from '../../assets/images/HomePageCover4kPortrait2.jpg';

dayjs.extend(weekday);
dayjs.extend(weekOfYear);
dayjs.extend(isSameOrBefore);

// Generic Grid Container
interface GridContainerProps {
  children: React.ReactNode;
  className?: string;
  columns?: number | string;
  gap?: string;
  fullWidth?: boolean;
  templateColumns?: string;
  direction?: 'ltr' | 'rtl';
  position?: React.CSSProperties['position'];
  top?: number | string;
  right?: number | string;
  left?: number | string;
  bottom?: number | string;
  height?: number | string;
  width?: number | string;
  style?: React.CSSProperties;
  padding?: number | string;
  margin?: number | string;
  display?: 'grid' | 'flex';
  flexDirection?: 'row' | 'column' | 'row-reverse' | 'column-reverse';
  alignItems?: React.CSSProperties['alignItems'];
  justifyContent?: React.CSSProperties['justifyContent'];
  flexWrap?: React.CSSProperties['flexWrap'];
  flexGrow?: number;
  flexShrink?: number;
  flexBasis?: string;
  containerType?: 'inline-size' | 'size' | 'normal';
  containerName?: string;
  minWidth?: string;
  maxWidth?: string;
  minHeight?: string;
  maxHeight?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';
  onClick?: React.MouseEventHandler<HTMLDivElement>;
  onMouseEnter?: React.MouseEventHandler<HTMLDivElement>;
  onMouseLeave?: React.MouseEventHandler<HTMLDivElement>;
  containerQuery?: {
    minWidth?: string;
    maxWidth?: string;
    minHeight?: string;
    maxHeight?: string;
  };
}

export const GridContainer: React.FC<GridContainerProps> = ({
  children,
  className = '',
  columns = 12,
  gap = '1rem',
  fullWidth = false,
  templateColumns,
  direction,
  position,
  top,
  right,
  left,
  bottom,
  height,
  width,
  style,
  padding,
  margin,
  display = 'grid',
  flexDirection = 'row',
  alignItems = 'stretch',
  justifyContent = 'center',
  flexWrap = 'nowrap',
  flexGrow,
  flexShrink,
  flexBasis,
  containerType = 'inline-size',
  containerName = 'grid',
  minWidth,
  maxWidth,
  minHeight,
  maxHeight,
  size,
  containerQuery,
  onClick,
  onMouseEnter,
  onMouseLeave,
}) => {
  const containerStyle: React.CSSProperties = {
    display,
    gap,
    direction,
    containerType,
    containerName,
    minWidth: containerQuery?.minWidth || minWidth,
    maxWidth: containerQuery?.maxWidth || maxWidth,
    minHeight: containerQuery?.minHeight || minHeight,
    maxHeight: containerQuery?.maxHeight || maxHeight,
    position: position as React.CSSProperties['position'],
    top,
    right,
    left,
    bottom,
    height,
    width: fullWidth ? '100%' : width,
    padding,
    margin,
    flexDirection,
    alignItems,
    justifyContent,
    flexWrap,
    flexGrow,
    flexShrink,
    flexBasis,
    ...style,
  };

  if (size) {
    containerStyle.minWidth = `clamp(10cqi, 20cqi, 30cqi)`;
    switch (size) {
      case 'xs':
        containerStyle.minWidth = `clamp(10cqi, 20cqi, 30cqi)`;
        break;
      case 'sm':
        containerStyle.minWidth = `clamp(20cqi, 30cqi, 40cqi)`;
        break;
      case 'md':
        containerStyle.minWidth = `clamp(30cqi, 40cqi, 50cqi)`;
        break;
      case 'lg':
        containerStyle.minWidth = `clamp(40cqi, 50cqi, 60cqi)`;
        break;
      case 'xl':
        containerStyle.minWidth = `clamp(50cqi, 60cqi, 70cqi)`;
        break;
      case 'xxl':
        containerStyle.minWidth = `clamp(60cqi, 70cqi, 80cqi)`;
        break;
    }
  }

  if (display === 'grid') {
    // Grid-specific styles
    if (templateColumns) {
      containerStyle.gridTemplateColumns = templateColumns;
    } else if (typeof columns === 'number') {
      containerStyle.gridTemplateColumns = `repeat(${columns}, 1fr)`;
    } else {
      containerStyle.gridTemplateColumns = columns;
    }
  } else {
    // Flex-specific styles
    containerStyle.flexDirection = flexDirection;
    containerStyle.alignItems = alignItems;
    containerStyle.justifyContent = justifyContent;
    containerStyle.flexWrap = flexWrap;
    containerStyle.position = position as React.CSSProperties['position'];
    if (flexGrow !== undefined) containerStyle.flexGrow = flexGrow;
    if (flexShrink !== undefined) containerStyle.flexShrink = flexShrink;
    if (flexBasis !== undefined) containerStyle.flexBasis = flexBasis;
  }

  return (
    <div
      className={`grid-container ${className}`}
      style={containerStyle}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {children}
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
  const { fluentTheme } = useAppTheme();
  const isMobile = useIsMobile();

  const gridContainerStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
    gap: fluentTheme.spacing.m,
  };

  const gridItemStyles: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-start',
    flexDirection: 'row',
    maxWidth: !isMobile ? '200px' : 'none',
    marginBottom: fluentTheme.spacing.m,
    paddingRight: fluentTheme.spacing.s1,
  };

  const filledCircleStyles: React.CSSProperties = {
    borderRadius: '50px',
    width: '3rem',
    height: '3rem',
    flexShrink: 0,
    backgroundColor: fluentTheme.palette.themePrimary,
    marginRight: fluentTheme.spacing.s2,
  };

  const textStyles: React.CSSProperties = {
    marginLeft: fluentTheme.spacing.s1,
    color: fluentTheme.palette.neutralPrimary,
    fontSize: fluentTheme.fonts.medium.fontSize,
  };

  return (
    <div style={gridContainerStyles}>
      {skills.map((skill, index) => (
        <div key={index} style={gridItemStyles}>
          <div style={filledCircleStyles} />
          <span style={textStyles}>{skill.name}</span>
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
  isHomePage?: boolean;
  backgroundImage?: string;
}

export const ViewportGrid: React.FC<ViewportGridProps> = ({
  leftChildren,
  rightChildren,
  className = '',
  reversed = false,
  imagePosition = 'left',
  respectLayoutPreference = true,
  columns,
  fullscreen = false,
  nested = false,
  isHomePage = false,
  backgroundImage = 'one',
}) => {
  const { layoutPreference, readingDirection, theme, themeMode } =
    useAppTheme();
  const [isEntering, setIsEntering] = React.useState(false);
  const { currentView } = useNavigationStore();
  const orientation = useDeviceOrientation();
  const { filter } = useColorVisionFilter();
  const isXLScreen = useIsLargeDesktop();

  // Handle body scrolling class for mobile portrait scrolling
  React.useEffect(() => {
    const body = document.body;
    const html = document.documentElement;

    if (orientation === 'portrait' && !isHomePage) {
      body.classList.add('allow-vertical-scroll');
      html.classList.add('allow-vertical-scroll');
    } else {
      body.classList.remove('allow-vertical-scroll');
      html.classList.remove('allow-vertical-scroll');
    }

    return () => {
      body.classList.remove('allow-vertical-scroll');
      html.classList.remove('allow-vertical-scroll');
    };
  }, [orientation, isHomePage]);

  // Handle route changes
  React.useEffect(() => {
    setIsEntering(true);
    const timer = setTimeout(() => setIsEntering(false), 200);
    return () => clearTimeout(timer);
  }, []);

  // Get default columns based on page type
  const defaultColumns = React.useMemo(() => {
    if (isHomePage) {
      switch (orientation) {
        case 'portrait':
          return {
            left: 12,
            right: 12,
          };
        case 'square':
          return {
            left: backgroundImage === 'one' ? 4 : 7,
            right: backgroundImage === 'one' ? 8 : 5,
          };
        case 'landscape':
          return {
            left: backgroundImage === 'one' ? 8 : 4,
            right: backgroundImage === 'one' ? 4 : 8,
          };
        case 'mobile-landscape':
          return {
            left: backgroundImage === 'one' ? 8 : 3,
            right: backgroundImage === 'one' ? 4 : 9,
          };
        default:
          return {
            left: 6,
            right: 6,
          };
      }
    }
    // Regular pages
    switch (orientation) {
      case 'portrait':
        return {
          left: 12,
          right: 12,
        };
      case 'square':
        return {
          left: 3,
          right: 9,
        };
      case 'landscape':
        return {
          left: isXLScreen ? 4 : 3,
          right: isXLScreen ? 8 : 9,
        };
      case 'mobile-landscape':
        return {
          left: 3,
          right: 9,
        };
      default:
        return {
          left: 6,
          right: 6,
        };
    }
  }, [orientation, backgroundImage, isHomePage, isXLScreen]);

  // Get grid template columns based on device and content
  const gridTemplateColumns = React.useMemo(() => {
    if (orientation === 'portrait') return '1fr';

    // Special handling for home page in mobile landscape
    if (isHomePage && orientation === 'mobile-landscape') {
      return backgroundImage === 'one' ? '2fr 1fr' : '1fr 2fr';
    }

    const finalColumns = columns || defaultColumns;
    return `${finalColumns.left}fr ${finalColumns.right}fr`;
  }, [orientation, columns, defaultColumns, isHomePage, backgroundImage]);

  // Determine which children to show based on layout
  const shouldShowLeftChildren = React.useMemo(() => {
    if (!isHomePage) return true;
    if (orientation === 'portrait') return false;

    // For home page, determine based on layout preference and background image
    if (respectLayoutPreference) {
      return layoutPreference === 'right-handed'
        ? backgroundImage === 'one'
        : backgroundImage === 'two';
    }

    // Default behavior if not respecting layout preference
    return backgroundImage === 'one';
  }, [
    isHomePage,
    orientation,
    backgroundImage,
    layoutPreference,
    respectLayoutPreference,
  ]);

  const shouldShowRightChildren = React.useMemo(() => {
    if (!isHomePage) return true;
    if (orientation === 'portrait') return true;

    // For home page, determine based on layout preference and background image
    if (respectLayoutPreference) {
      return layoutPreference === 'right-handed'
        ? backgroundImage === 'two'
        : backgroundImage === 'one';
    }

    // Default behavior if not respecting layout preference
    return backgroundImage === 'two';
  }, [
    isHomePage,
    orientation,
    backgroundImage,
    layoutPreference,
    respectLayoutPreference,
  ]);

  // Build class names
  const classes = React.useMemo(() => {
    const baseClasses = ['viewport-grid'];
    if (className) baseClasses.push(className);
    if (reversed) baseClasses.push('reversed');
    if (imagePosition === 'top' || imagePosition === 'bottom')
      baseClasses.push('stacked');
    if (imagePosition === 'bottom' || imagePosition === 'right')
      baseClasses.push('flipped');
    if (fullscreen) baseClasses.push('fullscreen');
    if (nested) baseClasses.push('nested');
    return baseClasses.join(' ');
  }, [className, reversed, imagePosition, fullscreen, nested]);

  return (
    <GridContainer
      className={classes}
      templateColumns={gridTemplateColumns}
      fullWidth={fullscreen}
      direction={isHomePage ? 'ltr' : readingDirection}
      display='grid'
      style={{
        position: 'relative',
        minHeight: orientation === 'landscape' ? 'min(100vh, 800px)' : '100vh',
        width: '100%',
        padding: nested
          ? undefined
          : orientation === 'portrait'
            ? '1rem 0.5rem'
            : orientation === 'mobile-landscape'
              ? '1rem 0.5rem'
              : '2rem',
        gap:
          orientation === 'portrait'
            ? '0'
            : orientation === 'mobile-landscape'
              ? '0'
              : '2rem',
        gridTemplateRows:
          orientation === 'portrait' && !isHomePage ? 'auto auto' : 'auto',
        overflow: isHomePage && orientation === 'portrait' ? 'clip' : 'hidden',
      }}
    >
      {currentView === 'home' && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: `url(${
              backgroundImage === 'one'
                ? orientation === 'landscape'
                  ? backgroundImageOneLandscape
                  : orientation === 'portrait'
                    ? backgroundImageOnePortrait
                    : backgroundImageOneLandscape
                : orientation === 'landscape'
                  ? backgroundImageTwoLandscape
                  : orientation === 'portrait'
                    ? backgroundImageTwoPortrait
                    : backgroundImageTwoLandscape
            })`,
            backgroundSize: 'cover',
            backgroundPosition:
              orientation === 'square'
                ? backgroundImage === 'one'
                  ? '80% center'
                  : '20% center'
                : orientation === 'portrait'
                  ? backgroundImage === 'one'
                    ? 'center'
                    : '33% center'
                  : 'center',
            backgroundRepeat: 'no-repeat',
            transform:
              layoutPreference === 'left-handed' && orientation !== 'portrait'
                ? 'scaleX(-1)'
                : 'none',
            filter: filter,
            zIndex: -1,
          }}
        />
      )}
      {currentView !== 'home' && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background:
              themeMode === 'high-contrast'
                ? theme.gradients.light.background
                : themeMode === 'dark'
                  ? theme.gradients.dark.background
                  : theme.gradients.light.background,
            zIndex: -1,
          }}
        />
      )}
      {shouldShowLeftChildren && leftChildren && (
        <div
          className='viewport-left'
          style={{
            ...(nested ? { padding: 0 } : {}),
            ...(isEntering ? { animation: 'fadeIn 0.3s ease-in-out' } : {}),
            gridColumn: orientation === 'portrait' ? '1 / -1' : '1 / 2',
            textAlign: isHomePage
              ? 'center'
              : readingDirection === 'rtl'
                ? 'right'
                : 'left',
            maxWidth: '100%',
            height: 'auto',
            display: 'grid',
            placeItems:
              orientation === 'mobile-landscape' && isHomePage
                ? 'center'
                : 'center',
            paddingBottom: orientation === 'portrait' ? '2rem' : 0,
            transform:
              orientation === 'mobile-landscape' && isHomePage
                ? 'scale(0.9)'
                : 'none',
          }}
        >
          <div style={{ maxWidth: '100%', height: 'auto' }}>{leftChildren}</div>
        </div>
      )}
      {shouldShowRightChildren && rightChildren && (
        <div
          className='viewport-right'
          style={{
            ...(nested ? { padding: 0 } : {}),
            ...(isEntering
              ? {
                  animation: 'fadeIn 0.3s ease-in-out',
                  animationFillMode: 'forwards',
                }
              : {}),
            gridColumn: orientation === 'portrait' ? '1 / -1' : '2 / -1',
            textAlign: isHomePage
              ? 'center'
              : readingDirection === 'rtl'
                ? 'right'
                : 'left',
            display: 'grid',
            placeItems:
              orientation === 'portrait'
                ? isHomePage
                  ? 'end center'
                  : 'start center'
                : orientation === 'mobile-landscape' && isHomePage
                  ? 'center'
                  : 'center',
            maxWidth: '100%',
            width: '100%',
            height: orientation === 'portrait' ? 'auto' : 'min(100vh, 800px)',
            overflowY:
              orientation === 'portrait' ||
              (orientation === 'mobile-landscape' && isHomePage)
                ? 'clip'
                : 'auto',
            overflowX: 'clip',
            paddingTop:
              orientation === 'mobile-landscape' && !isHomePage ? '5rem' : 0,
            paddingBottom:
              orientation === 'portrait'
                ? '1rem'
                : orientation === 'mobile-landscape'
                  ? '2rem'
                  : 0,
            transform:
              orientation === 'mobile-landscape' && isHomePage
                ? 'scale(0.85)'
                : 'none',
          }}
        >
          {rightChildren}
        </div>
      )}
    </GridContainer>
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
