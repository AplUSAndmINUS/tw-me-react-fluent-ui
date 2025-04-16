import { Text, mergeStyles } from '@fluentui/react';
import { useAppTheme } from '../../../../ThemeProvider';

interface CalendarDayProps {
  day?: number | string;
  handleSetDay?: () => void;
  type: 'inactive' | 'active' | 'day';
}

// individual day buttons, inactive, and numbers for the calendar
export const CalendarDay: React.FC<CalendarDayProps> = ({
  day,
  handleSetDay,
  type,
}) => {
  const { fluentTheme } = useAppTheme();

  const dayCardClass = mergeStyles({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: fluentTheme.spacing.l2,
    margin: `0 ${fluentTheme.spacing.s1}`,
    cursor: type === 'active' ? 'pointer' : 'default',
    backgroundColor:
      type === 'inactive'
        ? fluentTheme.palette.neutralLighterAlt
        : fluentTheme.palette.neutralLighter,
    borderRadius: fluentTheme.effects.roundedCorner2,
    transition: 'background-color 0.2s ease',
    selectors: {
      '&:hover':
        type === 'active'
          ? {
              backgroundColor: fluentTheme.palette.neutralLight,
            }
          : {},
    },
  });

  const textClass = mergeStyles({
    fontSize: fluentTheme.fonts.xLarge.fontSize,
    fontWeight: fluentTheme.fonts.xLarge.fontWeight,
    color:
      type === 'day'
        ? fluentTheme.palette.white
        : fluentTheme.palette.neutralPrimary,
    margin: 0,
  });

  let content;

  switch (type) {
    case 'inactive':
      content = <div className={dayCardClass} />;
      break;
    case 'active':
      content = (
        <div className={dayCardClass} onClick={handleSetDay}>
          <Text className={textClass}>{day}</Text>
        </div>
      );
      break;
    default:
      content = (
        <div className={dayCardClass}>
          <Text className={textClass}>{day}</Text>
        </div>
      );
  }

  return <>{content}</>;
};

export default CalendarDay;
