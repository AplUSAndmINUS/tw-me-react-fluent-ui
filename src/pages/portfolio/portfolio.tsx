import React from 'react';

import { ViewportGrid } from '../../theme/layouts/ViewportGrid';
import { UnderConstruction } from '../home/home';

export const Portfolio: React.FC = () => {
  return (
    <ViewportGrid
      leftChildren={<div>This is my Portfolio Page!</div>}
      rightChildren={<UnderConstruction />}
    />
  );
};

export default Portfolio;
