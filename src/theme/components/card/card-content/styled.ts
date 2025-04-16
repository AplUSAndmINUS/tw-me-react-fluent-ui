import styled from 'styled-components';
import { Card } from '@mui/material';

export const ContentCard = styled(Card)`
  aspect-ratio: 1.3 / 1;
  padding: 1.75rem;
  display: flex;
  flex-direction: column;
  align-items: space-evenly;
  justify-content: space-around;
  max-width: 250px;
  @media screen and (max-width: 1000px) {
    min-width: 15%;
  }
  @media screen and (max-width: 600px) {
    min-width: 15%;
    padding: 1rem;
  }
`;