import React from 'react';

// import { AnimationDemo } from '../../theme/components/animations';
import { ImageCard } from '../../theme/components/card/card-image/card-image';
import { FilterToolbar } from '../../theme/components/filter-toolbar/filter-toolbar';
import { ViewportGrid } from '../../theme/layouts/ViewportGrid';

export const Blog: React.FC = () => {
  return (
    <ViewportGrid
      leftChildren={<ImageCard />} // blog card goes here, which shouldn't be changed
      rightChildren={<div>
        <FilterToolbar />
        <h1>Blog</h1>
        <p>Welcome to the blog section. Here you can find various articles and posts.</p>
        <p>Use the toolbar below to filter and sort the content.</p>
        {/* <p>Use the content picker to change the view type.</p> */}
        {/* <p>Use the date picker to filter posts by date.</p> */}
        {/* <p>Use the search bar to find specific posts.</p> */}
        {/* <p>Use the tags to filter posts by category.</p> */}
        <p>Enjoy reading!</p>
      </div>} // Blog content goes here
    />
    // <AnimationDemo /> commenting out the AnimationDemo in case I need to see it later
  );
};

export default Blog;
