import React from 'react';

import { ViewportGrid } from '../../theme/layouts/GridComponents';

export const Settings: React.FC = () => {
  return (
    <ViewportGrid
      leftChildren={<div>Left Content</div>}
      rightChildren={<div>This is my Settings Page!</div>}
      reversed={false}
      columns={{
        left: 4,
        right: 8,
      }}
      respectLayoutPreference={true}
    />
  );
};

export default Settings;
