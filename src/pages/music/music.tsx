import React from 'react';

import { ViewportGrid } from '../../theme/layouts/ViewportGrid';
import { UnderConstruction } from '../home/home';

export const Music: React.FC = () => {
  return (
    <ViewportGrid
      leftChildren={<div>This is my Music Page!</div>}
      rightChildren={<UnderConstruction />}
    />
  );
};

export default Music;
