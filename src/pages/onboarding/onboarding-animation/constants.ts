// Typing animation texts for all the states
const fullTextOne = 'welcome in!';
const fullTextTwo = "I'm glad you're here :)";
const fullTextThree = 'Start';

const mistakeTextOne = `Oops... let's make that a heading instead, shall we?`;
const mistakeTextTwo = `Ha! I forgot again. Let's make that a subheading.`;
const mistakeTextThree = `Well you can't click on that, can you now? Let's make that a button!`;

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
};
