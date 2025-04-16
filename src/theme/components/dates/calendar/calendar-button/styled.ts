import styled from 'styled-components';
import { Card } from '@mui/material';
interface CalendarDayProps {
  isSelectRow: boolean;
}

export const CalendarButtonCard = styled(Card)<CalendarDayProps>`
  display: flex;
  justify-content: center;
  align-items: center;
  max-width: 300px;
  border: none;
  border-radius: 0px !important;
  cursor: pointer;
  ${(props) =>
    props.isSelectRow && 'background-color: #d3d3d3 !important'}; // fix later
`;
