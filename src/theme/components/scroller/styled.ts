import styled from 'styled-components';
import { ArrowForwardIos } from '@mui/icons-material';

interface ScrollerTextProps {
  isHomePage: boolean;
};

export const DownArrow = styled(ArrowForwardIos) <ScrollerTextProps>`
  transform: rotate(90deg);
  font-size: 1rem !important;
  color: ${props => props.isHomePage && 'var(--white) !important;'};
`;

export const ScrollText = styled.h3<ScrollerTextProps>`
  font-family: var(--font-family-h3);
  font-size: var(--font-size1_25);
  font-weight: ${(props) =>
    props.isHomePage && 'var(--font-weight-light) !important;'};
  letter-spacing: 0.2rem;
  margin-right: var(--base-4);
  text-transform: lowercase;
  color: ${(props) => props.isHomePage && 'var(--white) !important;'};
`;
