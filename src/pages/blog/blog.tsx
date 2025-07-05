import React from 'react';

import { AnimationDemo } from '../../theme/components/animations';
import { ViewportGrid } from '../../theme/layouts/ViewportGrid';

export const Blog: React.FC = () => {
  return (
    // <ViewportGrid
    //   leftChildren={<div>Left Content</div>}
    //   rightChildren={<div>This is my Blog!</div>}
    // />
    <AnimationDemo />
  );
};

export default Blog;
