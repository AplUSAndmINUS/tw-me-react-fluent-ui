import React from 'react';

import { ViewportGrid } from '../../theme/layouts/ViewportGrid';
import { UnderConstruction } from '../home/home';
export const Books: React.FC = () => {
  return (
    <ViewportGrid
      leftChildren={<div>This is the Books Page!</div>}
      rightChildren={<UnderConstruction />}
    />
  );
};

export default Books;
