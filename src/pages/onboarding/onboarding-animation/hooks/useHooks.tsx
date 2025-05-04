import { Typography } from '../../../../theme/components/typography/typography';
import {
  h1StyleSteps,
  h3StyleSteps,
  buttonStyleSteps,
  HTMLCodeThree,
  HTMLCodeTwo,
  HTMLCodeOne,
  CSSCodeThree,
  CSSCodeTwo,
  CSSCodeOne,
  fullTextThree,
  fullTextTwo,
  fullTextOne,
} from '../constants';
import { AnimationOneJSX, AnimationTwoJSX, AnimatedButton } from '../onboarding-animation';


const getCurrentH1Props = (step: number) => {
  return h1StyleSteps
    .slice(0, step + 1)
    .reduce((acc, curr) => ({ ...acc, ...curr }), {});
};

const getCurrentH3Props = (step: number) => {
  return h3StyleSteps
    .slice(0, step + 1)
    .reduce((acc, curr) => ({ ...acc, ...curr }), {});
};

const getCurrentButtonProps = (step: number) => {
  return buttonStyleSteps
    .slice(0, step + 1)
    .reduce((acc, curr) => ({ ...acc, ...curr }), {});
};

const getCurrentText = (stage: string) => {
  if (stage.startsWith('typing-one') || stage.startsWith('styling-one'))
    return fullTextOne;
  if (stage.startsWith('typing-two') || stage.startsWith('styling-two'))
    return fullTextTwo;
  if (stage.startsWith('typing-three') || stage.startsWith('styling-three'))
    return fullTextThree;
  return '';
};

const getCurrentCSS = (stage: string) => {
  if (stage.startsWith('styling-one')) return CSSCodeOne;
  if (stage.startsWith('styling-two')) return CSSCodeTwo;
  if (stage.startsWith('styling-three')) return CSSCodeThree;
  return [];
};

// this shows the browser's output for just HTML code and no CSS
const getVariant = (stage: string) => {
  if (stage.startsWith('markup-one'))
    return (
      <Typography variant='h1' fontFamily='Times New Roman'>
        welcome in!
      </Typography>
    );
  if (stage.startsWith('markup-two'))
    return (
      <Typography variant='h3' fontFamily='Times New Roman'>
        I'm glad you're here :)
      </Typography>
    );
  if (stage.startsWith('markup-three')) return <button>Start</button>;
  return null;
};
  
const getCurrentMarkup = (stage: string) => {
  if (stage.includes('markup-one')) return HTMLCodeOne;
  if (stage.includes('markup-two')) return HTMLCodeTwo;
  if (stage.includes('markup-three')) return HTMLCodeThree;
  return '';
};

const getStyleStepLength = (stage: string) => {
  if (stage.includes('styling-one')) return h1StyleSteps.length;
  if (stage.includes('styling-two')) return h3StyleSteps.length;
  if (stage.includes('styling-three')) return buttonStyleSteps.length;
  return 0;
};

export {
  getCurrentH1Props,
  getCurrentH3Props,
  getCurrentButtonProps,
  getCurrentMarkup,
  getStyleStepLength,
  getCurrentText,
  getCurrentCSS,
  getVariant,
};
