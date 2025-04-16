import styled from 'styled-components';
import { Card } from '@mui/material';
interface CalendarDayProps {
  cardType: 'inactive' | 'active' | 'day';
  isDarkMode: boolean;
}

export const CalendarDayCard = styled(Card)<CalendarDayProps>`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  min-width: 50px;
  max-width: 75px;
  aspect-ratio: 1 / 1;
  border: none;
  border-radius: 0px !important;
  user-select: none;

  // defaults to light or dark mode's background color
  background-color: ${(props) =>
    props.cardType === 'inactive'
      ? props.isDarkMode
        ? 'var(--calendar-inactive-black) !important;'
        : 'var(--contrast-secondary) !important;'
      : props.cardType === 'day'
      ? props.isDarkMode
        ? 'var(--calendar-primary-dark) !important;'
        : 'var(--calendar-primary-light) !important;'
      : 'white'};
  ${(props) => props.cardType === 'active' && 'cursor: pointer'};
`;
