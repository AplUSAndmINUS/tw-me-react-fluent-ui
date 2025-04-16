import styled from 'styled-components';

interface Props {
  isDarkMode: boolean;
  isMobile: boolean;
  number: number;
}

const circumference = 2 * Math.PI * 46;

export const OutlinedCircle = styled.svg<Props>`
  display: inline-block;
  width: 100px;
  height: 100px;
  margin: 0;
  position: relative;
  ${(props) => !props.isMobile && 'margin-left: 1rem !important'}
`;

export const Circle = styled.circle<Props>`
  fill: none;
  stroke: ${(props) =>
    props.isDarkMode
      ? props.number < 50
        ? 'var(--error-dark);'
        : props.number >= 50 && props.number < 80
        ? 'var(--warning-dark);'
        : 'var(--blue-primary-dark);'
      : props.number < 50
      ? 'var(--error-light);'
      : props.number >= 50 && props.number < 80
      ? 'var(--warning-light);'
      : 'var(--blue-primary-light);'};
  stroke-width: 5;
  stroke-linecap: round;
  stroke-dasharray: ${circumference};
  stroke-dashoffset: calc(
    ${(props) => 100 - props.number}% * ${circumference} / 100
  );
  transition: stroke-dashoffset 0.5s;
`;

// .percentage-circle {
//   display: inline-block;
//   position: relative;
//   width: 100px;
//   height: 100px;
//   border-radius: 50%;
//   border: 5px solid transparent;
// }

// background: ${props => props.isDarkMode
//   ? 'var(--blue-primary-dark)'
//   : 'var(--blue-primary-light)'};

// .percentage-circle h3 {
//   position: absolute;
//   top: 50%;
//   left: 50%;
//   transform: translate(-50%, -50%);
//   margin: 0;
//   font-size: 24px;
// }

// .percentage-circle:before {
//   content: "";
//   display: block;
//   position: absolute;
//   top: 0;
//   left: 0;
//   width: 100%;
//   height: 100%;
//   border-radius: 50%;
//   border: 5px solid #000;
//   border-top-color: transparent;
//   border-right-color: transparent;
//   transform: rotate(95deg);
// }
