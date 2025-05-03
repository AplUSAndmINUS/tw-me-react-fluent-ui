const fullTextOne = 'welcome in!';
const fullTextTwo = "I'm glad you're here :)";
const fullTextThree = 'Start';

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

export {
  fullTextOne,
  fullTextTwo,
  fullTextThree,
  HTMLCodeOne,
  HTMLCodeTwo,
  HTMLCodeThree,
  CSSCodeOne,
  CSSCodeTwo,
  CSSCodeThree,
};
