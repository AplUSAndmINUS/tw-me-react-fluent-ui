import React from 'react';

import { ViewportGrid } from '../../theme/layouts/grid-components';

export const Portfolio: React.FC = () => {
  return (
    <ViewportGrid
      leftChildren={<div>Left Content</div>}
      rightChildren={<div>This is my Portfolio Page!</div>}
    />
  );
};

export default Portfolio;
