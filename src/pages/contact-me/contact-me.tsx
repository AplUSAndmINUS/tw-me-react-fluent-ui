import React from 'react';

import { ViewportGrid } from '../../theme/layouts/GridComponents';

export const ContactMe: React.FC = () => {
  return (
    <ViewportGrid
      leftChildren={<div>Left Content</div>}
      rightChildren={<div>This is the Contact Me Page!</div>}
    />
  );
};

export default ContactMe;
