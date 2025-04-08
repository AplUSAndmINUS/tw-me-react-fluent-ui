import React from 'react';

import { ViewportGrid } from '../../theme/layouts/GridComponents';

export const About: React.FC = () => {
  return (
    <ViewportGrid
      leftChildren={<div>Left Content</div>}
      rightChildren={<div>This is the About Page!</div>}
    />
  );
};

export default About;
