import styled from 'styled-components';
import { Card } from "@mui/material";

interface CardImageProps {
  isDarkMode: boolean;
}

const CardImage = styled(Card)<CardImageProps>`
  @media (max-width: 600px) {
    max-height: 50vh;
  }
  min-width: 100%;
  min-height: 33vh;
  max-width: 420px;
  max-height: 50vh;
  @media screen and (min-width: 960px) and (max-width: 1279px) {
    max-height: 60vh;
  }
  @media (min-width: 1280px) {
    max-height: 70vh;
  }
  overflow: hidden;
  background: ${(props) =>
    props.isDarkMode ? 'linear-gradient(45deg, black, transparent)' : 'none'};
  box-shadow: ${(props) =>
    props.isDarkMode
      ? '1px 2px 3px rgba(0,0,0,0.25)'
      : '2px 4px 4px rgba(0,0,0,0.5)'};
  position: relative;
  border-radius: 0;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export default CardImage;