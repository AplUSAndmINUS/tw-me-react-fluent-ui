import React from 'react';

import { ViewportGrid } from '../../theme/layouts/GridComponents';

export const Books: React.FC = () => {
  return (
    <ViewportGrid
      leftChildren={<div>Left Content</div>}
      rightChildren={<div>This is the Books Page!</div>}
    />
  );
};

export default Books;
