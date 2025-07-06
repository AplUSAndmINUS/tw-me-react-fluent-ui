import React from 'react';

// import { AnimationDemo } from '../../theme/components/animations';
import { ImageCard } from '../../theme/components/card/card-image/card-image';
import { ViewportGrid } from '../../theme/layouts/ViewportGrid';

export const Blog: React.FC = () => {
  return (
    <ViewportGrid
      leftChildren={<ImageCard />}
      rightChildren={<div>This is my Blog!</div>}
    />
    // <AnimationDemo />
  );
};

export default Blog;
