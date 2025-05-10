import React from 'react';
interface ContentPostProps {
  postId?: string;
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
