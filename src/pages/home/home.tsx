import React from 'react';

import { ViewportGrid } from '../../theme/layouts/GridComponents';

export const Home: React.FC = () => {
  return (
    <ViewportGrid
      leftChildren={<div>Left Content</div>}
      rightChildren={<div>This is my Home Page!</div>}
      reversed={false}
      columns={{
        left: 3,
        right: 9,
      }}
      respectLayoutPreference={true}
    />
  );
};

export default Home;
