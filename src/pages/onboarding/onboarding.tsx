import React from 'react';

import { FluentButton } from '../../theme/components/button/button';
import { ViewportGrid } from '../../theme/layouts/ViewportGrid';

const OnboardingContent = () => {
  return (
    <div>
      <h2>well hi there!</h2>
      <h4>I'm glad you're here</h4>
      <FluentButton>Start</FluentButton>
    </div>
  );
};

export const Onboarding: React.FC = () => {
  return (
    <ViewportGrid
      fullscreen
      leftChildren={<OnboardingContent />}
      rightChildren={null}
    />
  );
};

export default Onboarding;
