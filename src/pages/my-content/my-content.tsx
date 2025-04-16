import React from 'react';

import { ViewportGrid } from '../../theme/layouts/grid-components';

export const MyContent: React.FC = () => {
  return (
    <ViewportGrid
      leftChildren={<div>Left Content</div>}
      rightChildren={<div>This is My big Content landing Page!</div>}
    />
  );
};

export default MyContent;
