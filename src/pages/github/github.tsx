import React from 'react';

import { ViewportGrid } from '../../theme/layouts/ViewportGrid';
import { UnderConstruction } from '../home/home';
export const GitHub: React.FC = () => {
  return (
    <ViewportGrid
      leftChildren={<div>This is my GitHub Page!</div>}
      rightChildren={<UnderConstruction />}
    />
  );
};

export default GitHub;
