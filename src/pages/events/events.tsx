import React from 'react';

import { ViewportGrid } from '../../theme/layouts/grid-components';

export const Events: React.FC = () => {
  return (
    <ViewportGrid
      leftChildren={<div>Left Content</div>}
      rightChildren={<div>This is the Events Page!</div>}
    />
  );
};

export default Events;
