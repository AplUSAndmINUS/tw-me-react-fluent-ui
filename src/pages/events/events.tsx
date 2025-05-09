import React from 'react';

import { ViewportGrid } from '../../theme/layouts/ViewportGrid';
import { UnderConstruction } from '../home/home';

export const Events: React.FC = () => {
  return (
    <ViewportGrid
      leftChildren={<div>This is my Events Page!</div>}
      rightChildren={<UnderConstruction />}
    />
  );
};

export default Events;
