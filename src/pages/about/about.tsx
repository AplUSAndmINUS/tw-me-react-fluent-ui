import React from 'react';

import { ImageCard } from '../../theme/components/card/card-image/card-image';
import { ViewportGrid } from '../../theme/layouts/grid-components';

export const About: React.FC = () => {
  return (
    <ViewportGrid
      leftChildren={<ImageCard />}
      rightChildren={<p>This is my About Page!</p>}
      respectLayoutPreference={true}
    />
  );
};

export default About;
