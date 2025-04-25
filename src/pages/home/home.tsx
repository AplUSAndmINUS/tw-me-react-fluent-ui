import React from 'react';
import { ViewportGrid } from '../../theme/layouts/grid-components';

export const Home: React.FC = () => {
  return (
    <ViewportGrid
      leftChildren={<p>Left Content</p>}
      rightChildren={<p>This is my Home Page!</p>}
      isHomePage={true}
      respectLayoutPreference={true}
    />
  );
};

export default Home;
