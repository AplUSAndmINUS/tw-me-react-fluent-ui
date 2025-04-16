import React from 'react';

import { ViewportGrid } from '../../theme/layouts/grid-components';

export const Home: React.FC = () => {
  return (
    <ViewportGrid
      leftChildren={<div>Left Content</div>}
      rightChildren={<div>This is my Home Page!</div>}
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
