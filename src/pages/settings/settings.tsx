import React from 'react';

import { ViewportGrid } from '../../theme/layouts/grid-components';

export const Settings: React.FC = () => {
  return (
    <ViewportGrid
      leftChildren={<div>This is my Settings Page!</div>}
      reversed={false}
      columns={{
        left: 12,
        right: 0,
      }}
      respectLayoutPreference={true}
    />
  );
};

export default Settings;
