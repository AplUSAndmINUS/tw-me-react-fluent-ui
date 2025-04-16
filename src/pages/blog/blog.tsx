import React from 'react';

import { ViewportGrid } from '../../theme/layouts/grid-components';

export const Blog: React.FC = () => {
  return (
    <ViewportGrid
      leftChildren={<div>Left Content</div>}
      rightChildren={<div>This is my Blog!</div>}
    />
  );
};

export default Blog;
