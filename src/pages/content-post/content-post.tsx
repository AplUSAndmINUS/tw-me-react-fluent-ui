import React from 'react';

import { ViewportGrid } from '../../theme/layouts/GridComponents';

interface ContentPostProps {
  postId: string;
}

const ContentPost: React.FC<ContentPostProps> = ({ postId }) => {
  return (
    <div>
      <h1>Content Post {postId}</h1>
      {/* Add your post content here */}
    </div>
  );
};

export default ContentPost;
