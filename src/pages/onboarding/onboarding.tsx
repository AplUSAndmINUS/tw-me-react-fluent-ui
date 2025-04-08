import React from 'react';

import { ViewportGrid } from '../../theme/layouts/GridComponents';

export const Onboarding: React.FC = () => {
  return (
    <ViewportGrid
      leftChildren={<div>This is my Onboarding Page!</div>}
      reversed={false}
      columns={{
        left: 12,
        right: 0,
      }}
      respectLayoutPreference={true}
    />
  );
};

export default Onboarding;
