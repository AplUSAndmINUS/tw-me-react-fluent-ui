import { Typography } from '@mui/material';

import { useChangeTheme } from '../../../../utils/hooks/useChangeTheme';
import { CalendarDayCard } from './styled';

interface CalendarDayProps {
  day?: number | string;
  handleSetDay?: () => void;
  type: 'inactive' | 'active' | 'day';
}

// individual day buttons, inactive, and numbers for the calendar
export const CalendarDay = ({ day, handleSetDay, type }: CalendarDayProps) => {
  const { isDarkMode } = useChangeTheme();

  let content;

  switch (type) {
    case 'inactive':
      content = <CalendarDayCard cardType='inactive' isDarkMode={isDarkMode} />;
      break;
    case 'active':
      content = (
        <CalendarDayCard
          cardType='active'
          isDarkMode={isDarkMode}
          onClick={handleSetDay}
        >
          <Typography
            variant='h3'
            color={isDarkMode ? 'white' : 'black'}
            paddingBottom={0}
          >
            {day}
          </Typography>
        </CalendarDayCard>
      );
      break;
    default:
      content = (
        <CalendarDayCard cardType='day' isDarkMode={isDarkMode}>
          <Typography variant='h3' color='white' paddingBottom={0}>
            {day}
          </Typography>
        </CalendarDayCard>
      );
  }

  return <>{content}</>;
};

export default CalendarDay;
