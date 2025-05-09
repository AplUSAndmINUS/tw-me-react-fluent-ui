import React from 'react';

import { H1styles, H3styles } from '../component/typography';

const SkipView: React.FC = () => {
  return (
    <>
      <H1styles text='No problem!' />
      <H3styles text='You can always come back to this later by clicking the "Start onboarding" button in the main menu.' />
      <H3styles text='These settings are also available in the Settings gear.' />
    </>
  );
};
  
export default SkipView;
