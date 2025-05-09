import React from 'react';

import { ViewportGrid } from '../../theme/layouts/ViewportGrid';
import { UnderConstruction } from '../home/home';

export const Blog: React.FC = () => {
  return (
    <ViewportGrid
      leftChildren={<div>This is my Blog Page!</div>}
      rightChildren={<UnderConstruction />}
    />
  );
};

export default Blog;
