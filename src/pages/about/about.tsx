import React from 'react';
import { ViewportGrid } from '../../theme/layouts/grid-components';

export const About: React.FC = () => {
  return (
    <ViewportGrid
      leftChildren={<p>Left Content</p>}
      rightChildren={<p>This is my About Page!</p>}
      respectLayoutPreference={true}
    />
  );
};

export default About;
