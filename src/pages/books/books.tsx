import React from 'react';

import { ViewportGrid } from '../../theme/layouts/grid-components';

export const Books: React.FC = () => {
  return (
    <ViewportGrid
      leftChildren={<div>Left Content</div>}
      rightChildren={<div>This is the Books Page!</div>}
    />
  );
};

export default Books;
