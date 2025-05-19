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

// example usage

// const ContentPost: React.FC = () => {
//   const { id } = useParams();
//   const location = useLocation();

//   // Example: /blog/123, /portfolio/456, etc.
//   // You can parse the pathname to get the section
//   const section = location.pathname.split('/')[1]; // 'blog', 'portfolio', etc.

//   // Now you can use `section` to fetch the right data or adjust UI
//   // ...

//   return (
//     <div>
//       <h1>
//         {section} Post {id}
//       </h1>
//       {/* ... */}
//     </div>
//   );
// };