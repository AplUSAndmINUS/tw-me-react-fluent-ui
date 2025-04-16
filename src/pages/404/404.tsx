import React from 'react';

import { ViewportGrid } from '../../theme/layouts/grid-components';

const NotFound: React.FC = () => {
  return (
    <ViewportGrid
      columns={{ left: 0, right: 12 }}
      rightChildren={
        <div>
          <h1>Uh oh!</h1>
          <p>
            Sorry, we couldn't find what you were looking for. Let's go back
            Home.
          </p>
        </div>
      }
    />
  );
};

export default NotFound;
