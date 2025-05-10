import React from 'react';
import { useParams } from 'react-router-dom';

const ContentPost: React.FC = () => {
  const { id } = useParams();
  console.log('[ContentPost] id', id);
  console.log('[ContentPost] MOUNT');
  console.log('[ContentPost] render');

  // TODO: fetch post data from API
  // TODO: display post data

  return (
    <div>
      <h1>Content Post {id}</h1>
      {/* Add your post content here */}
    </div>
  );
};

export default ContentPost;
