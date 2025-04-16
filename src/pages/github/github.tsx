import React from 'react';

import { ViewportGrid } from '../../theme/layouts/grid-components';

export const GitHub: React.FC = () => {
  return (
    <ViewportGrid
      leftChildren={<div>Left Content</div>}
      rightChildren={<div>This is my GitHub Page!</div>}
    />
  );
};

export default GitHub;
