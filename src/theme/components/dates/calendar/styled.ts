import styled from 'styled-components';

export const CalendarDaysGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 1rem;
  margin: 2rem auto;
  justify-content: space-evenly;
  align-items: stretch;
  row-gap: 1.5rem;
`;