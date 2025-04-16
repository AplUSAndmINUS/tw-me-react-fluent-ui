import React from 'react';

import { ViewportGrid } from '../../theme/layouts/grid-components';

export const Music: React.FC = () => {
  return (
    <ViewportGrid
      leftChildren={<div>Left Content</div>}
      rightChildren={<div>This is my Music Page!</div>}
    />
  );
};

export default Music;
