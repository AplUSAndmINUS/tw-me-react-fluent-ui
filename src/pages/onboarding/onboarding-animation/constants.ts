import { AnimationStep } from "../onboarding.types";

// Typing animation texts for all the states
const fullTextOne = 'welcome in!';
const fullTextTwo = "I'm glad you're here :)";
const fullTextThree = 'Start';

const mistakeTextOne = `Oops... let's make that a heading instead, shall we?`;
const mistakeTextTwo = `Ha! I forgot again. Let's make that a subheading.`;
const mistakeTextThree = `Well you can't click on that, can you now? Let's make that a button!`;

const markupTextOne = '<h1 class="css-H1heading">welcome in!</h1>';
const markupTextTwo = '<h3 class="css-H3heading">I\'m glad you\'re here :)</h3>';
const markupTextThree = '<button class="css-button">Start</button>';

const stylingTextOne = `Something is missing... styling perhaps?`;
const stylingTextTwo = `Let's add some styling to that.`;
const stylingTextThree = `And now... the finishing touches!`;

const successTextOne = `Great! Now let's make a subheading.`;
const successTextTwo = `Perfect! Now let's make a button.`;
const successTextThree = `There we go. We're done! :)`;

const finalText = '...well then...';
const completedText = 'Now I can properly introduce you!';

const HTMLCodeOne = `
  <h1 class="css-H1heading">
    welcome in!
  </h1>
`;

const HTMLCodeTwo = `
  <h3 class="css-H3heading">
    I'm glad you're here :)
  </h3>
`;

const HTMLCodeThree = `
  <button class="css-button">
    Start
  </button>
`;

const CSSCodeOne = [
  '.css-H1heading { ',
  'color: #0078d4;',
  'font-size: clamp(4rem, 4cqi, 6rem);',
  'text-shadow: 2px 4px 4px rgba(0,0,0,0.2);',
  'margin-bottom: clamp(0.5rem, 1cqi, 1rem);',
  '}',
];

const CSSCodeTwo = [
  '.css-H3heading { ',
  'color: #333;',
  'font-size: clamp(1.5rem, 3cqi, 3.5rem);',
  'font-weight: 200;',
  'font-variation-settings: "wght" 300, "wdth" 200, "slnt" 0;',
  'margin-bottom: clamp(1rem, 2cqi, 2rem);',
  '}',
];

const CSSCodeThree = [
  '.css-button { ',
  'background: #0078d4;',
  'font-size: 1.25rem;',
  'padding: 1rem 2rem;',
  'border-radius: 0.5rem;',
  'border: none;',
  'cursor: pointer;',
  '}',
];

const h1StyleSteps = [
  { color: '#0078d4' },
  { fontFamily: 'proxima-nova, "Roboto Flex", Arial, Helvetica, sans-serif' },
  { fontSize: 'clamp(4rem, 4cqi, 6rem)' },
  { textShadow: '2px 4px 4px rgba(0,0,0,0.2)' },
  { marginBottom: 'clamp(0.5rem, 1cqi, 1rem)' },
];

const h3StyleSteps = [
  { color: '#333' },
  { fontFamily: '"Roboto Flex", Arial, Helvetica,sans-serif' },
  { fontSize: 'clamp(1.5rem, 3cqi, 3.5rem)' },
  { fontWeight: '200' },
  { fontVariationSettings: '"wght" 300, "wdth" 200, "slnt" 0' },
  { marginBottom: 'clamp(1rem, 2cqi, 2rem)' },
];

const buttonStyleSteps = [
  { background: '#0078d4' },
  { fontFamily: '"Roboto Flex", Arial, Helvetica, sans-serif' },
  { fontSize: '1.25rem' },
  { padding: '1rem 2rem' },
  { borderRadius: '0.5rem' },
  { border: 'none' },
];

const animationSteps: AnimationStep[] = [
  // first step heading h1
  { type: 'wait', duration: 1000 },
  { type: 'typing', text: fullTextOne, speed: 150 },
  { type: 'backspace', text: fullTextOne, speed: 80 },
  { type: 'mistake', text: mistakeTextOne, speed: 120 },
  { type: 'backspace', text: mistakeTextOne, speed: 80 },
  { type: 'markup', markup: markupTextOne, speed: 125 },
  { type: 'pre-style', text: stylingTextOne, speed: 125 },
  { type: 'styling', styleKey: h1StyleSteps, speed: 125 },
  { type: 'success', text: successTextOne, speed: 120 },
  { type: 'backspace', text: successTextOne, speed: 80 },
  // second step heading h3
  { type: 'wait', duration: 1000 },
  { type: 'typing', text: fullTextTwo, speed: 150 },
  { type: 'backspace', text: fullTextTwo, speed: 80 },
  { type: 'mistake', text: mistakeTextTwo, speed: 120 },
  { type: 'backspace', text: mistakeTextTwo, speed: 80 },
  { type: 'markup', markup: markupTextTwo, speed: 125 },
  { type: 'pre-style', text: stylingTextTwo, speed: 125 },
  { type: 'styling', styleKey: h3StyleSteps, speed: 125 },
  { type: 'success', text: successTextTwo, speed: 120 },
  { type: 'backspace', text: successTextTwo, speed: 80 },

  // third step button
  { type: 'wait', duration: 1000 },
  { type: 'typing', text: fullTextThree, speed: 150 },
  { type: 'backspace', text: fullTextThree, speed: 80 },
  { type: 'mistake', text: mistakeTextThree, speed: 120 },
  { type: 'backspace', text: mistakeTextThree, speed: 80 },
  { type: 'markup', markup: markupTextThree, speed: 125 },
  { type: 'pre-style', text: stylingTextThree, speed: 125 },
  { type: 'styling', styleKey: buttonStyleSteps, speed: 125 },
  { type: 'success', text: successTextThree, speed: 120 },
  { type: 'backspace', text: successTextThree, speed: 80 },
  // final step and completion
  { type: 'wait', duration: 1000 },
  { type: 'final', text: finalText, speed: 120 },
  { type: 'completed', text: completedText, speed: 120 },
];

export {
  fullTextOne,
  fullTextTwo,
  fullTextThree,
  mistakeTextOne,
  mistakeTextTwo,
  mistakeTextThree,
  successTextOne,
  successTextTwo,
  successTextThree,
  finalText,
  completedText,
  stylingTextOne,
  stylingTextTwo,
  stylingTextThree,
  HTMLCodeOne,
  HTMLCodeTwo,
  HTMLCodeThree,
  CSSCodeOne,
  CSSCodeTwo,
  CSSCodeThree,
  h1StyleSteps,
  h3StyleSteps,
  buttonStyleSteps,
  animationSteps,
};
