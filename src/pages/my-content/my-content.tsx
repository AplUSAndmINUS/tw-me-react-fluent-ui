import React from 'react';

import { ViewportGrid } from '../../theme/layouts/ViewportGrid';
import { UnderConstruction } from '../home/home';
export const MyContent: React.FC = () => {
  return (
    <ViewportGrid
      leftChildren={<div>This is my Content Page!</div>}
      rightChildren={<UnderConstruction />}
    />
  );
};

export default MyContent;
