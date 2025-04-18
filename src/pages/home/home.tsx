import React from 'react';

import { ViewportGrid } from '../../theme/layouts/grid-components';

export const Home: React.FC = () => {
  return (
    <ViewportGrid
      leftChildren={<p>Left Content</p>}
      rightChildren={<p>This is my Home Page!</p>}
      reversed={false}
      columns={{
        left: 4,
        right: 8,
      }}
      respectLayoutPreference={true}
    />
  );
};

export default Home;
